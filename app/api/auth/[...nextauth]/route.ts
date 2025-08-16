import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import StravaProvider from "next-auth/providers/strava";

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    StravaProvider({
      clientId: process.env.STRAVA_CLIENT_ID!,
      clientSecret: process.env.STRAVA_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: "read,activity:read_all",
          approval_prompt: "force",
        },
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }: any) {
      return true;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.id = String(token.sub);
      }
      return session;
    },
    async jwt({ token, user, account }: any) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
  events: {
    async signIn({ user, account, profile }: any) {
      // Store Strava tokens after successful sign in
      if (account?.provider === "strava" && account.access_token && user?.id) {
        const userId = String(user.id);

        try {
          await prisma.stravaToken.upsert({
            where: { userId },
            update: {
              accessToken: account.access_token,
              refreshToken: account.refresh_token!,
              expiresAt: new Date(account.expires_at! * 1000),
            },
            create: {
              userId,
              accessToken: account.access_token,
              refreshToken: account.refresh_token!,
              expiresAt: new Date(account.expires_at! * 1000),
            },
          });
        } catch (error) {
          console.error("Error storing Strava tokens:", error);
        }
      }
    },
  },
  pages: {
    signIn: "/",
  },
  session: {
    strategy: "jwt" as const,
  },
  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };

