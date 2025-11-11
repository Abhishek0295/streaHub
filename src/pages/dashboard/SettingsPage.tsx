import React, { useState } from 'react';
import { Settings, Link, Youtube, Video, Rss, Save, ExternalLink } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const SettingsPage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [connectedPlatforms, setConnectedPlatforms] = useState(
    user?.connectedPlatforms || {
      youtube: false,
      vimeo: false,
      dailymotion: false,
    }
  );
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    friendRequests: true,
    streamAlerts: true,
    weeklyDigest: false,
  });
  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showOnlineStatus: true,
    allowFriendRequests: true,
    showStreamHistory: true,
  });

  const handleConnectPlatform = (platform: string) => {
    setConnectedPlatforms(prev => ({
      ...prev,
      [platform]: !prev[platform as keyof typeof prev]
    }));
  };

  const handleNotificationChange = (setting: string) => {
    setNotifications(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev]
    }));
  };

  const handlePrivacyChange = (setting: string) => {
    setPrivacy(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev]
    }));
  };

  const handleSaveSettings = () => {
    updateUser({
      connectedPlatforms,
    });
    // Show success message
    console.log('Settings saved');
  };

  const platforms = [
    {
      id: 'youtube',
      name: 'YouTube',
      icon: Youtube,
      color: 'bg-red-100 text-red-600',
      description: 'Share your streams to YouTube',
    },
    {
      id: 'vimeo',
      name: 'Vimeo',
      icon: Video,
      color: 'bg-blue-100 text-blue-600',
      description: 'Upload to Vimeo for professional sharing',
    },
    {
      id: 'dailymotion',
      name: 'Dailymotion',
      icon: Video,
      color: 'bg-orange-100 text-orange-600',
      description: 'Expand your reach with Dailymotion',
    },
  ];

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Manage your platform connections and preferences</p>
        </div>

        <div className="space-y-8">
          {/* Platform Connections */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <Link className="h-5 w-5 mr-2" />
                Platform Connections
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Connect your external accounts to share streams with one click
              </p>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                {platforms.map((platform) => {
                  const Icon = platform.icon;
                  const isConnected = connectedPlatforms[platform.id as keyof typeof connectedPlatforms];
                  
                  return (
                    <div key={platform.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${platform.color}`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{platform.name}</h4>
                          <p className="text-sm text-gray-600">{platform.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        {isConnected && (
                          <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            Connected
                          </span>
                        )}
                        <button
                          onClick={() => handleConnectPlatform(platform.id)}
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            isConnected
                              ? 'bg-red-50 text-red-600 hover:bg-red-100'
                              : 'bg-purple-600 text-white hover:bg-purple-700'
                          }`}
                        >
                          {isConnected ? 'Disconnect' : 'Connect'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RSS Feed Settings */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <Rss className="h-5 w-5 mr-2" />
                RSS Feed
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Your RSS feed for podcast distribution
              </p>
            </div>

            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Your RSS Feed URL</h4>
                    <code className="text-sm text-gray-600 bg-white px-2 py-1 rounded mt-1 inline-block">
                      https://streamhub.com/rss/{user?.id}
                    </code>
                  </div>
                  <button className="text-purple-600 hover:text-purple-700">
                    <ExternalLink className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Use this URL to submit your streams to podcast platforms like Apple Podcasts and Spotify.
              </p>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Notification Preferences</h3>
              <p className="text-sm text-gray-600 mt-1">
                Choose how you want to be notified
              </p>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {key === 'emailNotifications' && 'Receive notifications via email'}
                        {key === 'pushNotifications' && 'Get push notifications in your browser'}
                        {key === 'friendRequests' && 'Be notified when someone sends a friend request'}
                        {key === 'streamAlerts' && 'Get alerts when friends go live'}
                        {key === 'weeklyDigest' && 'Weekly summary of your streaming activity'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleNotificationChange(key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                        value ? 'bg-purple-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          value ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Privacy Settings</h3>
              <p className="text-sm text-gray-600 mt-1">
                Control who can see your information
              </p>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {Object.entries(privacy).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {key === 'publicProfile' && 'Make your profile visible to everyone'}
                        {key === 'showOnlineStatus' && 'Let friends see when you\'re online'}
                        {key === 'allowFriendRequests' && 'Allow others to send friend requests'}
                        {key === 'showStreamHistory' && 'Make your stream history public'}
                      </p>
                    </div>
                    <button
                      onClick={() => handlePrivacyChange(key)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                        value ? 'bg-purple-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          value ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSaveSettings}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center"
            >
              <Save className="h-5 w-5 mr-2" />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;