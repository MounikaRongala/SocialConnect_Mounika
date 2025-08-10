// src/store/authStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      isAuthenticated: false,
      isBlocked: localStorage.getItem("isBlocked") === "true",
      users: [
        {
          id: "1",
          username: "demo",
          email: "demo@example.com",
          password: "demo123",
          firstName: "Demo",
          lastName: "User",
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          username: "mouni",
          email: "mouni@example.com",
          password: "mouni123",
          firstName: "Mouni",
          lastName: "Rongala",
          createdAt: new Date().toISOString(),
        },
        {
          id: "3",
          username: "hema",
          email: "hema@example.com",
          password: "mouni123",
          firstName: "Hema",
          lastName: "maheswari",
          createdAt: new Date().toISOString(),
        },
        {
          id: "4",
          username: "soniya",
          email: "Soniya@example.com",
          password: "mouni123",
          firstName: "Soniya",
          lastName: "User",
          createdAt: new Date().toISOString(),
        },
        {
          id: "5",
          username: "gayatri",
          email: "Gayatri@example.com",
          password: "mouni123",
          firstName: "Gayatri",
          lastName: "User",
          createdAt: new Date().toISOString(),
        },
      ],

      // Actions
      login: async (username, password) => {
        const { users } = get();
        const user = users.find(
          (u) =>
            (u.username === username || u.email === username) &&
            u.password === password
        );

        if (user) {
          set({
            user: { ...user, password: undefined },
            isAuthenticated: true,
            isBlocked: false, // Reset block status on login
          });
          localStorage.removeItem("isBlocked");
          return { success: true, user };
        }

        return { success: false, error: "Invalid credentials" };
      },

      register: async (userData) => {
        const { users } = get();

        const exists = users.find(
          (u) => u.username === userData.username || u.email === userData.email
        );

        if (exists) {
          return {
            success: false,
            error:
              exists.username === userData.username
                ? "Username already exists"
                : "Email already registered",
          };
        }

        const newUser = {
          id: Date.now().toString(),
          ...userData,
          createdAt: new Date().toISOString(),
        };

        set({ users: [...users, newUser] });
        return { success: true, user: newUser };
      },

      // Block user action - only for HIGH severity
      blockUser: () => {
        set({ isBlocked: true });
        localStorage.setItem("isBlocked", "true");
      },

      // Unblock user action
      unblockUser: () => {
        set({ isBlocked: false });
        localStorage.removeItem("isBlocked");
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, isBlocked: false });
        localStorage.removeItem("isBlocked");
      },

      updateUser: (updates) => {
        const { user, users } = get();
        if (!user) return;

        const updatedUser = { ...user, ...updates };
        const updatedUsers = users.map((u) =>
          u.id === user.id ? updatedUser : u
        );

        set({
          user: updatedUser,
          users: updatedUsers,
        });
      },
      syncBlockState: () => {
        const blocked = localStorage.getItem("isBlocked") === "true";
        set({ isBlocked: blocked });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        isBlocked: state.isBlocked,
        users: state.users,
      }),
    }
  )
);

export default useAuthStore;
