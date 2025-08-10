// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { MessageSquare, Heart, Share2, Send, AlertTriangle, Shield } from 'lucide-react';
import useAuthStore from '../store/authStore';
import usePostsStore from '../store/postsStore';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Textarea from '../components/ui/Textarea';
import Layout from '../components/layout/Layout';
import toast from 'react-hot-toast';

const PostComposer = () => {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, isBlocked } = useAuthStore();
  const { createPost } = usePostsStore();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) return;

    // Check if user is blocked
    if (isBlocked) {
      toast.error('You are currently blocked from posting');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await createPost(content, user?.id);

      if (result.success) {
        setContent('');
      } else if (result.blocked) {
        // User is now blocked, clear content
        setContent('');
      } else {
        toast.error(result.error || 'Warning! Failed to create post, please check your sentence');
      }
    } catch (error) {
      toast.error('Warning! Failed to create post, please check your sentence');
    } finally {
      setIsSubmitting(false);
    }
  };

  // If user is blocked, show blocked UI
if (isBlocked) {
  return (
    <div className="card p-6 bg-red-50 border-red-200">
      <div className="text-center">
        <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-red-900 mb-2">Account Restricted</h3>
        <p className="text-red-700">
          Your account has been temporarily restricted due to community guideline violations.
        </p>
        <button
          onClick={() => {
            // just show message, don't unblock
            toast.success(
              "Your request has been sent to the admin/support team. We will get back to you soon! Happy to help.",
              {
                duration: 5000,
                style: {
                  background: "#2563eb",
                  color: "white",
                  fontSize: "14px",
                }
              }
            );
          }}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Appeal Block
        </button>
      </div>
    </div>
  );
}


  return (
    <div className="card p-6">
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-4">
          <Avatar user={user} />
          <div className="flex-1">
            <Textarea
              placeholder={`What's on your mind, ${user?.firstName}?`}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={500}
              showCounter
              rows={3}
              className="w-full"
              disabled={isSubmitting || isBlocked}
            />

            <div className="flex justify-between items-center mt-4">
              <div className="text-sm text-gray-500">
                Share your thoughts safely with our Advance Speech Detection Model.
              </div>

              <Button
                type="submit"
                variant="primary"
                disabled={!content.trim() || isSubmitting || isBlocked}
                loading={isSubmitting}
              >
                Share Post
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

const PostItem = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentContent, setCommentContent] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);

  const { user, users, isBlocked } = useAuthStore();
  const { likePost, addComment } = usePostsStore();

  const postAuthor = users.find(u => u.id === post.userId);

  useEffect(() => {
    setIsLiked(post.likes?.includes(user?.id) || false);
  }, [post.likes, user?.id]);

  const handleLike = () => {
    if (isBlocked) {
      toast.error('You are currently blocked from interacting');
      return;
    }

    likePost(post.id, user?.id);
    setIsLiked(!isLiked);
  };

  const handleComment = async (e) => {
    e.preventDefault();

    if (!commentContent.trim()) return;

    if (isBlocked) {
      toast.error('You are currently blocked from commenting');
      return;
    }

    setIsCommenting(true);

    try {
      const result = await addComment(post.id, commentContent, user?.id);

      if (result.success) {
        setCommentContent('');
      } else if (result.blocked) {
        // User is now blocked
        setCommentContent('');
      } else {
        toast.error(result.error || 'Failed to add comment');
      }
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setIsCommenting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="card p-6">
      {/* Post Header */}
      <div className="flex items-center space-x-3 mb-4">
        <Avatar user={postAuthor} />
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900">
            {postAuthor?.firstName} {postAuthor?.lastName}
          </h4>
          <p className="text-sm text-gray-500">@{postAuthor?.username} • {formatDate(post.createdAt)}</p>
        </div>

        {/* Moderation Score Indicator */}
        {post.moderationScore > 0.1 && (
          <div className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
            Moderated
          </div>
        )}
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Post Actions */}
      <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 text-sm transition-colors ${
            isLiked 
              ? 'text-red-600 hover:text-red-700' 
              : 'text-gray-500 hover:text-red-600'
          }`}
          disabled={isBlocked}
        >
          <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          <span>{post.likes?.length || 0}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 text-sm text-gray-500 hover:text-primary-600 transition-colors"
        >
          <MessageSquare className="w-5 h-5" />
          <span>{post.comments?.length || 0}</span>
        </button>

        <button className="flex items-center space-x-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
          <Share2 className="w-5 h-5" />
          <span>Share</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-6 pt-6 border-t border-gray-100 space-y-4">
          {/* Existing Comments */}
          {post.comments?.map((comment, index) => {
            const commentAuthor = users.find(u => u.id === comment.userId);
            return (
              <div key={index} className="flex space-x-3">
                <Avatar user={commentAuthor} size="sm" />
                <div className="flex-1">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-sm text-gray-900">
                        {commentAuthor?.firstName} {commentAuthor?.lastName}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDate(comment.createdAt)}
                      </span>
                      {comment.moderationScore > 0.1 && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-1 py-0.5 rounded">
                          Moderated
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-800">{comment.content}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add Comment */}
          {!isBlocked && (
            <form onSubmit={handleComment} className="flex space-x-3">
              <Avatar user={user} size="sm" />
              <div className="flex-1">
                <div className="relative">
                  <Textarea
                    placeholder="Write a comment..."
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    rows={2}
                    maxLength={300}
                    className="text-sm"
                    disabled={isCommenting}
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!commentContent.trim() || isCommenting || isBlocked}
                    loading={isCommenting}
                    className="absolute bottom-2 right-2"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export const Dashboard = () => {
  const { user, isAuthenticated, isBlocked, users,syncBlockState  } = useAuthStore();
  const { posts, getPosts } = usePostsStore();
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalBlocked: 0,
    totalUsers: 0
  });

    // Keep block state synced
  useEffect(() => {
    syncBlockState();
  }, [syncBlockState]);

  useEffect(() => {
   
    if (isAuthenticated) {
      const allPosts = getPosts();
      // Get blocked users count from localStorage
      const blockedUsers = JSON.parse(localStorage.getItem("blockedUsers") || "[]");
      
      setStats({
        totalPosts: allPosts.length,
        totalBlocked: blockedUsers.length,
        totalUsers: users.length
      });
    }
  }, [isAuthenticated, users, posts],);

  const allPosts = getPosts();

  if (!isAuthenticated) {
    return (
      
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
            <p className="text-gray-600">Please sign in to view your dashboard.</p>
          </div>
        </div>
      
    );
  }

  return (
    
      <div className="min-h-screen bg-gradient-to-r from-gray-200 via-blue-100 to-gray-300 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.firstName}! 👋
            </h1>
            <p className="text-gray-600">Share your thoughts safely with our Advance Speech Detection Model.</p>

            {/* Moderation Stats */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Content Protected</span>
                </div>
                <p className="text-2xl font-bold text-green-900 mt-1">{stats.totalPosts}</p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Users Blocked</span>
                </div>
                <p className="text-2xl font-bold text-blue-900 mt-1">{stats.totalBlocked}</p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-purple-800">Safe Community</span>
                </div>
                <p className="text-2xl font-bold text-purple-900 mt-1">Active</p>
              </div>
            </div>

            {/* Blocked User Notice */}
            {isBlocked && (
              <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <span className="text-sm font-medium text-red-800">
                     Your account is currently restricted due to policy violations
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Post Composer */}
          <div className="mb-8">
            <PostComposer />
          </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {allPosts.length === 0 ? (
              <div className="card p-12 text-center">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No posts yet</h3>
                <p className="text-gray-500">Be the first to share something with the community!</p>
              </div>
            ) : (
              allPosts.map((post) => (
                <PostItem key={post.id} post={post} />
              ))
            )}
          </div>
        </div>
      </div>
    
  );
};

export default Dashboard;
