import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { stravaAPI } from '@/lib/strava';
import { TokenService } from '@/lib/token-service';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function GET(request: NextRequest) {
  try {
    // Get the user session with proper configuration
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      console.log('No session or user ID found');
      return NextResponse.json({ error: 'Unauthorized - No valid session' }, { status: 401 });
    }

    // Get valid access token from database
    const accessToken = await TokenService.getValidAccessToken(session.user.id);

    if (!accessToken) {
      return NextResponse.json({ error: 'No valid Strava tokens found' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const perPage = parseInt(searchParams.get('per_page') || '30');

    const activities = await stravaAPI.getActivities(accessToken, page, perPage);
    return NextResponse.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error);
    return NextResponse.json({ error: 'Failed to fetch activities' }, { status: 500 });
  }
}
