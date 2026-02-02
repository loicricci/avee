/**
 * Mock Supabase Client
 * Replaces real Supabase authentication with mock implementation
 */

import { mockAuth } from "./mockApi";

// Store auth state callbacks
let authStateCallbacks: Array<(event: string, session: any) => void> = [];

export const supabase = {
  auth: {
    signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
      const result = await mockAuth.signIn(email, password);
      
      // Create user object with id field (Supabase format)
      const user = {
        ...result.user,
        id: result.user.user_id, // Map user_id to id for Supabase compatibility
      };
      
      // Trigger auth state change callbacks
      const session = {
        access_token: result.session.access_token,
        refresh_token: result.session.refresh_token,
        user: user,
      };
      
      authStateCallbacks.forEach(callback => {
        try {
          callback("SIGNED_IN", session);
        } catch (e) {
          console.error("Auth state callback error:", e);
        }
      });
      
      return {
        data: {
          user: user,
          session: session,
        },
        error: null,
      };
    },

    signUp: async ({ email, password }: { email: string; password: string }) => {
      const result = await mockAuth.signUp(email, password);
      
      // Create user object with id field (Supabase format)
      const user = {
        ...result.user,
        id: result.user.user_id, // Map user_id to id for Supabase compatibility
      };
      
      // Trigger auth state change callbacks
      const session = {
        access_token: result.session.access_token,
        refresh_token: result.session.refresh_token,
        user: user,
      };
      
      authStateCallbacks.forEach(callback => {
        try {
          callback("SIGNED_IN", session);
        } catch (e) {
          console.error("Auth state callback error:", e);
        }
      });
      
      return {
        data: {
          user: user,
          session: session,
        },
        error: null,
      };
    },

    signOut: async () => {
      await mockAuth.signOut();
      
      // Trigger auth state change callbacks
      authStateCallbacks.forEach(callback => {
        try {
          callback("SIGNED_OUT", null);
        } catch (e) {
          console.error("Auth state callback error:", e);
        }
      });
      
      return {
        error: null,
      };
    },

    getSession: async () => {
      const result = await mockAuth.getSession();
      // Add id field to user in session
      if (result.data.session?.user) {
        result.data.session.user = {
          ...result.data.session.user,
          id: result.data.session.user.user_id,
        };
      }
      return result;
    },

    getUser: async () => {
      const result = await mockAuth.getUser();
      // Add id field to user
      if (result.data.user) {
        result.data.user = {
          ...result.data.user,
          id: result.data.user.user_id,
        };
      }
      return result;
    },

    onAuthStateChange: (callback: any) => {
      // Register the callback
      authStateCallbacks.push(callback);
      
      // Immediately call with current session if exists
      mockAuth.getSession().then((sessionData) => {
        if (sessionData.data.session) {
          // Add id field to user in session before calling callback
          const session = {
            ...sessionData.data.session,
            user: {
              ...sessionData.data.session.user,
              id: sessionData.data.session.user.user_id,
            },
          };
          callback("SIGNED_IN", session);
        }
      });

      // Return unsubscribe function
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              authStateCallbacks = authStateCallbacks.filter(cb => cb !== callback);
            },
          },
        },
      };
    },

    resetPasswordForEmail: async (email: string) => {
      return {
        data: {},
        error: null,
      };
    },

    updateUser: async (attributes: any) => {
      return {
        data: { user: { ...mockAuth.getUser(), ...attributes } },
        error: null,
      };
    },
  },

  storage: {
    from: (bucket: string) => ({
      upload: async (path: string, file: File | Blob, options?: any) => {
        // Simulate upload
        await new Promise((resolve) => setTimeout(resolve, 500));
        return {
          data: {
            path: path,
            fullPath: `${bucket}/${path}`,
          },
          error: null,
        };
      },

      getPublicUrl: (path: string) => {
        // Return a mock URL (or use a placeholder image)
        return {
          data: {
            publicUrl: `https://images.unsplash.com/photo-${Math.random().toString(36).substring(7)}?w=800`,
          },
        };
      },

      remove: async (paths: string[]) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        return {
          data: null,
          error: null,
        };
      },

      list: async (path?: string, options?: any) => {
        return {
          data: [],
          error: null,
        };
      },
    }),
  },
};

/**
 * Get the current user's access token for API requests
 */
export async function getAccessToken(): Promise<string> {
  const session = await mockAuth.getSession();
  return session.data.session?.access_token || "mock-token";
}
