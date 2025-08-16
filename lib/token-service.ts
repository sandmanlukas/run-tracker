import { prisma } from './prisma';
import { stravaAPI } from './strava';

export class TokenService {
  static async getValidAccessToken(userId: string): Promise<string | null> {
    try {
      const tokenRecord = await prisma.stravaToken.findUnique({
        where: { userId },
      });

      if (!tokenRecord) {
        return null;
      }

      // Check if token is expired (with 5 minute buffer)
      const now = new Date();
      const expiresAt = new Date(tokenRecord.expiresAt);
      const bufferTime = 5 * 60 * 1000; // 5 minutes in milliseconds

      if (now.getTime() + bufferTime >= expiresAt.getTime()) {
        // Token is expired or will expire soon, refresh it
        const refreshedTokens = await stravaAPI.refreshToken(tokenRecord.refreshToken);

        // Update the database with new tokens
        await prisma.stravaToken.update({
          where: { userId },
          data: {
            accessToken: refreshedTokens.access_token,
            refreshToken: refreshedTokens.refresh_token,
            expiresAt: new Date(refreshedTokens.expires_at * 1000),
          },
        });

        return refreshedTokens.access_token;
      }

      return tokenRecord.accessToken;
    } catch (error) {
      console.error('Error getting valid access token:', error);
      return null;
    }
  }

  static async deleteTokens(userId: string): Promise<void> {
    try {
      await prisma.stravaToken.delete({
        where: { userId },
      });
    } catch (error) {
      console.error('Error deleting tokens:', error);
    }
  }

  static async hasValidTokens(userId: string): Promise<boolean> {
    const token = await this.getValidAccessToken(userId);
    return token !== null;
  }
}

