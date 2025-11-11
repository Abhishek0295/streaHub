import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Play, Square, Users, MessageCircle, Share2, Settings } from 'lucide-react';
import { Comment } from '../../types';

const StreamPage: React.FC = () => {
  const { user } = useAuth();
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamTitle, setStreamTitle] = useState('');
  const [streamDescription, setStreamDescription] = useState('');
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      userId: '2',
      userName: 'Sarah',
      message: 'Great stream! 👏',
      timestamp: new Date().toISOString(),
    },
    {
      id: '2',
      userId: '3',
      userName: 'Mike',
      message: 'Love the content, keep it up!',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [newComment, setNewComment] = useState('');

  if (user?.plan === 'free') {
    return (
      <div className="p-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <Play className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Upgrade to Start Streaming</h2>
            <p className="text-gray-600 mb-6">
              Live streaming is available for paid subscribers. Upgrade your plan to start broadcasting to your audience.
            </p>
            <a
              href="/plans"
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 inline-flex items-center"
            >
              <Play className="h-5 w-5 mr-2" />
              View Plans
            </a>
          </div>
        </div>
      </div>
    );
  }

  const handleStartStream = () => {
    if (streamTitle.trim()) {
      setIsStreaming(true);
    }
  };

  const handleEndStream = () => {
    setIsStreaming(false);
  };

  const handleSendComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        userId: user?.id || '1',
        userName: user?.name || 'You',
        message: newComment,
        timestamp: new Date().toISOString(),
      };
      setComments(prev => [...prev, comment]);
      setNewComment('');
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Live Streaming</h1>
        <p className="text-gray-600">Share your passion with your audience in real-time</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Streaming Area */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
              {isStreaming ? (
                <div className="text-center">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse mb-4 mx-auto"></div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">🔴 Live Now</h3>
                  <p className="text-gray-600">{streamTitle}</p>
                </div>
              ) : (
                <div className="text-center">
                  <Play className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                  <p className="text-gray-500">Stream preview will appear here</p>
                </div>
              )}
            </div>

            <div className="p-6">
              {!isStreaming ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stream Title
                    </label>
                    <input
                      type="text"
                      value={streamTitle}
                      onChange={(e) => setStreamTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter your stream title..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={streamDescription}
                      onChange={(e) => setStreamDescription(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Describe what you'll be streaming..."
                    />
                  </div>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleStartStream}
                      disabled={!streamTitle.trim()}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Start Stream
                    </button>

                    <button className="text-gray-600 hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50 transition-colors">
                      <Settings className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{streamTitle}</h3>
                      <p className="text-gray-600">{streamDescription}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-600">12 viewers</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleEndStream}
                      className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center"
                    >
                      <Square className="h-5 w-5 mr-2" />
                      End Stream
                    </button>

                    <button className="text-gray-600 hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50 transition-colors">
                      <Share2 className="h-5 w-5" />
                    </button>

                    <button className="text-gray-600 hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50 transition-colors">
                      <Settings className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Chat/Comments Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm h-full flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Live Chat
              </h3>
            </div>

            <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-96">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-purple-600">
                      {comment.userName[0]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-900">{comment.userName}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(comment.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{comment.message}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendComment()}
                />
                <button
                  onClick={handleSendComment}
                  disabled={!newComment.trim()}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamPage;