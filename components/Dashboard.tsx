'use client';

import { useState, useEffect } from 'react';
import { StravaActivity } from '@/lib/strava';
import ActivityList from './ActivityList';

interface Stats {
  totalActivities: number;
  totalDistance: number;
  totalTime: number;
  averagePace: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalActivities: 0,
    totalDistance: 0,
    totalTime: 0,
    averagePace: 0
  });

  const calculateStats = (activities: StravaActivity[]) => {
    const runningActivities = activities.filter(a => a.type.toLowerCase() === 'run');

    const totalDistance = runningActivities.reduce((sum, activity) => sum + activity.distance, 0);
    const totalTime = runningActivities.reduce((sum, activity) => sum + activity.moving_time, 0);
    const averagePace = totalDistance > 0 ? totalTime / totalDistance : 0;

    setStats({
      totalActivities: runningActivities.length,
      totalDistance,
      totalTime,
      averagePace
    });
  };

  const formatDistance = (meters: number): string => {
    const km = meters / 1000;
    return `${km.toFixed(1)} km`;
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatPace = (secondsPerMeter: number): string => {
    if (secondsPerMeter === 0) return 'N/A';
    const minutesPerKm = secondsPerMeter * 1000 / 60;
    return `${minutesPerKm.toFixed(2)} min/km`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <span className="text-2xl">🏃</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-700">Total Runs</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalActivities}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <span className="text-2xl">📏</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-700">Total Distance</p>
              <p className="text-2xl font-bold text-gray-900">{formatDistance(stats.totalDistance)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <span className="text-2xl">⏱️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-700">Total Time</p>
              <p className="text-2xl font-bold text-gray-900">{formatDuration(stats.totalTime)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <span className="text-2xl">⚡</span>
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-700">Avg Pace</p>
              <p className="text-2xl font-bold text-gray-900">{formatPace(stats.averagePace)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <ActivityList />
    </div>
  );
}
