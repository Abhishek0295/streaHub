import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Users, Eye, Share2, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { mockStreams, mockFriends } from '../../data/mockData';

const DashboardOverview: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    {
      name: 'Total Streams',
      value: mockStreams.filter(s => s.status === 'ended').length.toString(),
      icon: Play,
      change: '+2',
      changeType: 'positive',
    },
    {
      name: 'Total Views',
      value: mockStreams.reduce((acc, stream) => acc + stream.viewCount, 0).toLocaleString(),
      icon: Eye,
      change: '+12%',
      changeType: 'positive',
    },
    {
      name: 'Friends',
      value: mockFriends.length.toString(),
      icon: Users,
      change: '+3',
      changeType: 'positive',
    },
    {
      name: 'Shares',
      value: mockStreams.reduce((acc, stream) => acc + stream.sharedTo.length, 0).toString(),
      icon: Share2,
      change: '+5',
      changeType: 'positive',
    },
  ];

  const recentStreams = mockStreams.slice(0, 3);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Here's what's happening with your streams today.</p>
      </div>

      {/* Quick Actions */}
      <div className="mb-8 flex flex-wrap gap-4">
        <Link
          to="/dashboard/stream"
          className={`${
            user?.plan === 'free' 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
          } px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2`}
        >
          <Play className="h-5 w-5" />
          <span>{user?.plan === 'free' ? 'Upgrade to Stream' : 'Go Live'}</span>
        </Link>
        <Link
          to="/dashboard/streams"
          className="bg-white text-gray-700 px-6 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50 transition-colors"
        >
          Manage Streams
        </Link>
        <Link
          to="/dashboard/friends"
          className="bg-white text-gray-700 px-6 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50 transition-colors"
        >
          View Friends
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className="h-8 w-8 text-purple-600" />
                </div>
                <div className="ml-4 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Streams */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Streams</h3>
          </div>
          <div className="p-0">
            {recentStreams.length > 0 ? (
              <div className="space-y-0">
                {recentStreams.map((stream) => (
                  <div key={stream.id} className="p-6 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center space-x-4">
                      <img
                        src={stream.thumbnailUrl}
                        alt={stream.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">{stream.title}</h4>
                        <p className="text-sm text-gray-500 mt-1">{stream.description}</p>
                        <div className="flex items-center mt-2 text-xs text-gray-400">
                          <span>{stream.viewCount} views</span>
                          <span className="mx-2">•</span>
                          <span>{new Date(stream.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className={`px-2 py-1 text-xs font-medium rounded-full ${
                        stream.status === 'live' 
                          ? 'bg-red-100 text-red-800' 
                          : stream.status === 'ended'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {stream.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center">
                <p className="text-gray-500">No streams yet. Start your first stream!</p>
              </div>
            )}
          </div>
        </div>

        {/* Friends Activity */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Friends Activity</h3>
          </div>
          <div className="p-0">
            {mockFriends.length > 0 ? (
              <div className="space-y-0">
                {mockFriends.map((friend) => (
                  <div key={friend.id} className="p-6 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center space-x-4">
                      {friend.avatar ? (
                        <img
                          src={friend.avatar}
                          alt={friend.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-purple-600" />
                        </div>
                      )}
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">{friend.name}</h4>
                        <p className="text-sm text-gray-500">
                          {friend.isStreaming ? 'Currently streaming' : friend.isOnline ? 'Online' : 'Offline'}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          friend.isOnline ? 'bg-green-400' : 'bg-gray-300'
                        }`} />
                        {friend.isStreaming && (
                          <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center">
                <p className="text-gray-500">Connect with other creators to see their activity!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;