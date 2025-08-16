'use client';

import { useState, useEffect } from 'react';
import { StravaActivity } from '@/lib/strava';

export default function ActivityList() {
  const [activities, setActivities] = useState<StravaActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/activities?per_page=20');

      if (!response.ok) {
        throw new Error('Failed to fetch activities');
      }

      const data = await response.json();
      setActivities(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const formatDistance = (meters: number): string => {
    const km = meters / 1000;
    return `${km.toFixed(2)} km`;
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPace = (averageSpeed: number): string => {
    if (averageSpeed <= 0) return 'N/A';
    const paceMinutes = 1000 / (averageSpeed * 60);
    const minutes = Math.floor(paceMinutes);
    const seconds = Math.round((paceMinutes - minutes) * 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}/km`;
  };

  const getActivityIcon = (type: string): string => {
    switch (type.toLowerCase()) {
      case 'run':
        return '🏃';
      case 'ride':
        return '🚴';
      case 'walk':
        return '🚶';
      case 'swim':
        return '🏊';
      case 'hike':
        return '🥾';
      default:
        return '🏃';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={fetchActivities}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Recent Activities</h2>

      {activities.length === 0 ? (
        <div className="text-center py-12 text-gray-700">
          No activities found. Start tracking your workouts on Strava!
        </div>
      ) : (
        <div className="grid gap-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="text-2xl">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1 text-gray-900">{activity.name}</h3>
                    <p className="text-gray-700 text-sm mb-2">
                      {formatDate(activity.start_date_local)} • {activity.type}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-700">Distance</span>
                        <p className="font-medium text-gray-900">{formatDistance(activity.distance)}</p>
                      </div>
                      <div>
                        <span className="text-gray-700">Duration</span>
                        <p className="font-medium text-gray-900">{formatDuration(activity.moving_time)}</p>
                      </div>
                      <div>
                        <span className="text-gray-700">Pace</span>
                        <p className="font-medium text-gray-900">
                          {formatPace(activity.average_speed)}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-700">Elevation</span>
                        <p className="font-medium text-gray-900">{Math.round(activity.total_elevation_gain)}m</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
