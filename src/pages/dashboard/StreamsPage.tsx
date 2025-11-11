import React, { useState } from 'react';
import { Play, Eye, Share2, Calendar, ExternalLink, Download } from 'lucide-react';
import { mockStreams } from '../../data/mockData';
import { Stream } from '../../types';

const StreamsPage: React.FC = () => {
  const [selectedStream, setSelectedStream] = useState<Stream | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const handleShare = (stream: Stream, platform: string) => {
    // Simulate sharing to platform
    console.log(`Sharing stream ${stream.id} to ${platform}`);
    setShareModalOpen(false);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Streams</h1>
          <p className="text-gray-600">Manage your past and upcoming streams</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center">
          <Play className="h-5 w-5 mr-2" />
          New Stream
        </button>
      </div>

      {/* Stream Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Play className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Streams</p>
              <p className="text-2xl font-bold text-gray-900">{mockStreams.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Eye className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Views</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStreams.reduce((acc, stream) => acc + stream.viewCount, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Share2 className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Shared</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockStreams.reduce((acc, stream) => acc + stream.sharedTo.length, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Calendar className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">This Month</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Streams List */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">All Streams</h3>
        </div>

        <div className="overflow-hidden">
          {mockStreams.map((stream) => (
            <div key={stream.id} className="p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <img
                  src={stream.thumbnailUrl}
                  alt={stream.title}
                  className="w-32 h-20 rounded-lg object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{stream.title}</h4>
                      <p className="text-gray-600 mb-2">{stream.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {stream.viewCount.toLocaleString()} views
                        </span>
                        {stream.duration > 0 && (
                          <span>{formatDuration(stream.duration)}</span>
                        )}
                        <span>{new Date(stream.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className={`px-3 py-1 text-xs font-medium rounded-full ${
                        stream.status === 'live' 
                          ? 'bg-red-100 text-red-800' 
                          : stream.status === 'ended'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {stream.status === 'live' ? '🔴 Live' : stream.status}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mt-4">
                    {stream.sharedTo.map((platform) => (
                      <span
                        key={platform}
                        className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded capitalize"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => {
                      setSelectedStream(stream);
                      setShareModalOpen(true);
                    }}
                    className="px-4 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                  >
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </button>
                  
                  <button className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center">
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </button>
                  
                  <button className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Share Modal */}
      {shareModalOpen && selectedStream && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Share "{selectedStream.title}"
            </h3>
            
            <div className="space-y-3">
              {['youtube', 'vimeo', 'dailymotion'].map((platform) => (
                <button
                  key={platform}
                  onClick={() => handleShare(selectedStream, platform)}
                  className={`w-full p-3 text-left border rounded-lg hover:bg-gray-50 transition-colors ${
                    selectedStream.sharedTo.includes(platform) 
                      ? 'border-green-300 bg-green-50' 
                      : 'border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium capitalize">{platform}</span>
                    {selectedStream.sharedTo.includes(platform) && (
                      <span className="text-green-600 text-sm">Already shared</span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShareModalOpen(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StreamsPage;