// src/store/postsStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";
import hateSpeechDetector from "../services/hateSpeechDetector";
import toast from "react-hot-toast";
import useAuthStore from "./authStore";

const usePostsStore = create(
  persist(
    (set, get) => ({
      // State
      posts: [],
      loading: false,

      // Actions
      createPost: async (content, userId) => {
        const { posts } = get();

        // Check for hate speech ONLY on submission
        const analysis = await hateSpeechDetector.analyzeText(content, userId);

        if (analysis.shouldBlock) {
          // Block the user for HIGH severity violations
          const { blockUser } = useAuthStore.getState();
          blockUser();

          return {
            success: false,
            error: "Account blocked due to severe policy violation",
            blocked: true,
            analysis,
          };
        }

        // Use censored text for MEDIUM/LOW violations
        const finalContent = analysis.censoredText;

        // Show warning if content was censored
        if (finalContent !== content) {
          toast.warning("Some words were automatically censored", {
            duration: 3000,
            style: {
              background: "#f59e0b",
              color: "white",
            },
          });
        }

        const newPost = {
          id: Date.now().toString(),
          content: finalContent, // Use censored version
          userId,
          createdAt: new Date().toISOString(),
          likes: [],
          comments: [],
          moderationScore: analysis.confidence,
        };

        set({ posts: [newPost, ...posts] });
        toast.success("Post created successfully!");
        return { success: true, post: newPost };
      },

      likePost: (postId, userId) => {
        const { posts } = get();
        const updatedPosts = posts.map((post) => {
          if (post.id === postId) {
            const likes = post.likes.includes(userId)
              ? post.likes.filter((id) => id !== userId)
              : [...post.likes, userId];
            return { ...post, likes };
          }
          return post;
        });

        set({ posts: updatedPosts });
      },

      addComment: async (postId, content, userId) => {
        // Check for hate speech in comment ONLY on submission
        const analysis = await hateSpeechDetector.analyzeText(content, userId);

        if (analysis.shouldBlock) {
          // Block the user for HIGH severity violations
          const { blockUser } = useAuthStore.getState();
          blockUser();

          return {
            success: false,
            error: "Account blocked due to severe policy violation",
            blocked: true,
            analysis,
          };
        }

        // Use censored text for MEDIUM/LOW violations
        const finalContent = analysis.censoredText;

        // Show warning if content was censored
        if (finalContent !== content) {
          toast.warning(
            "Some words in your comment were automatically censored",
            {
              duration: 3000,
              style: {
                background: "#f59e0b",
                color: "white",
              },
            }
          );
        }

        const { posts } = get();
        const newComment = {
          id: Date.now().toString(),
          content: finalContent, // Use censored version
          userId,
          createdAt: new Date().toISOString(),
          moderationScore: analysis.confidence,
        };

        const updatedPosts = posts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              comments: [...post.comments, newComment],
            };
          }
          return post;
        });

        set({ posts: updatedPosts });
        toast.success("Comment added successfully!");
        return { success: true, comment: newComment };
      },

      deletePost: (postId, userId) => {
        const { posts } = get();
        const post = posts.find((p) => p.id === postId);

        if (!post || post.userId !== userId) {
          toast.error("You can only delete your own posts");
          return;
        }

        set({ posts: posts.filter((p) => p.id !== postId) });
        toast.success("Post deleted successfully!");
      },

      getPosts: () => {
        return get().posts.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
      },

      getUserPosts: (userId) => {
        const { posts } = get();
        return posts
          .filter((post) => post.userId === userId)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      },

      setLoading: (loading) => set({ loading }),
    }),
    {
      name: "posts-storage",
      partialize: (state) => ({
        posts: state.posts,
      }),
    }
  )
);

export default usePostsStore;
