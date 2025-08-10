// src/pages/Profile.jsx
import { useState } from 'react';
import { Edit3, Save, X, User, Mail, Calendar, AlertTriangle } from 'lucide-react';
import useAuthStore from '../store/authStore';
import usePostsStore from '../store/postsStore';
import { useHateSpeech } from '../hooks/useHateSpeech';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import toast from 'react-hot-toast';

export const Profile = () => {
  const { user, updateUser } = useAuthStore();
  const { getUserPosts } = usePostsStore();
  const { isUserBlocked, getUserViolations, getStatistics } = useHateSpeech();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
  });

  const userPosts = getUserPosts(user?.id);
  const violations = getUserViolations(user?.id);
  const stats = getStatistics();
  const isBlocked = isUserBlocked(user?.id);

  const handleEditToggle = () => {
    if (isEditing) {
      setEditData({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
      });
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    if (!editData.firstName.trim() || !editData.lastName.trim() || !editData.email.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    updateUser(editData);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile Not Found</h2>
          <p className="text-gray-600">Please sign in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-200 via-blue-100 to-gray-300 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Profile Header */}
        <div className="card p-8 mb-8">
          {isBlocked && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2 text-red-800">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-semibold">Account Status: Restricted</span>
              </div>
              <p className="text-red-700 mt-2">
                Your account has been temporarily restricted due to community guideline violations.
              </p>
            </div>
          )}

          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            <Avatar user={user} size="xl" />

            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="First Name"
                      value={editData.firstName}
                      onChange={(e) => setEditData({...editData, firstName: e.target.value})}
                    />
                    <Input
                      placeholder="Last Name"
                      value={editData.lastName}
                      onChange={(e) => setEditData({...editData, lastName: e.target.value})}
                    />
                  </div>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={editData.email}
                    onChange={(e) => setEditData({...editData, email: e.target.value})}
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {user.firstName} {user.lastName}
                  </h1>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>@{user.username}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Joined {formatDate(user.createdAt)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              {isEditing ? (
                <>
                  <Button onClick={handleSave} variant="primary">
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button onClick={handleEditToggle} variant="secondary">
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </>
              ) : (
                <Button onClick={handleEditToggle} variant="secondary">
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 text-center">
            <div className="text-2xl font-bold text-primary-600 mb-2">{userPosts.length}</div>
            <div className="text-sm text-gray-600">Posts</div>
          </div>

          <div className="card p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">
              {userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)}
            </div>
            <div className="text-sm text-gray-600">Likes Received</div>
          </div>

          <div className="card p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {userPosts.reduce((sum, post) => sum + (post.comments?.length || 0), 0)}
            </div>
            <div className="text-sm text-gray-600">Comments</div>
          </div>

          <div className="card p-6 text-center">
            <div className={`text-2xl font-bold mb-2 ${isBlocked ? 'text-red-600' : 'text-green-600'}`}>
              {isBlocked ? 'Blocked' : 'Active'}
            </div>
            <div className="text-sm text-gray-600">Account Status</div>
          </div>
        </div>

        {/* Content Moderation Summary */}
        {violations.length > 0 && (
          <div className="card p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-yellow-600" />
              Content Moderation History
            </h3>

            <div className="space-y-4">
              {violations.slice(0, 3).map((violation, index) => (
                <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-yellow-800">
                      Violation #{violations.length - index}
                    </span>
                    <span className="text-xs text-yellow-600">
                      {formatDate(violation.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-yellow-700 mb-2">
                    Content: "{violation.content}"
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-yellow-600">
                    <span>Risk Level: {violation.risk}</span>
                    <span>Confidence: {Math.round(violation.confidence * 100)}%</span>
                  </div>
                </div>
              ))}

              {violations.length > 3 && (
                <p className="text-sm text-gray-500">
                  And {violations.length - 3} more violation{violations.length - 3 !== 1 ? 's' : ''}...
                </p>
              )}
            </div>
          </div>
        )}

        {/* Recent Posts */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Posts</h3>

          {userPosts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">You haven't posted anything yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userPosts.slice(0, 5).map((post) => (
                <div key={post.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-gray-500">
                      {formatDate(post.createdAt)}
                    </span>
                    {post.moderationScore > 0.1 && (
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                        Moderated (Score: {Math.round(post.moderationScore * 100)}%)
                      </span>
                    )}
                  </div>
                  <p className="text-gray-800 mb-3">{post.content}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{post.likes?.length || 0} likes</span>
                    <span>{post.comments?.length || 0} comments</span>
                  </div>
                </div>
              ))}

              {userPosts.length > 5 && (
                <p className="text-sm text-gray-500 text-center">
                  Showing 5 of {userPosts.length} posts
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
