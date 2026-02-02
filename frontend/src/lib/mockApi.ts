/**
 * Mock API Service
 * Complete replacement for backend API calls with static mock data
 * All functions return Promises to simulate async API behavior
 */

import {
  MOCK_USERS,
  MOCK_AGENTS,
  MOCK_POSTS,
  MOCK_COMMENTS,
  MOCK_CONVERSATIONS,
  MOCK_MESSAGES,
  MOCK_NOTIFICATIONS,
  MOCK_AGENT_UPDATES,
  MOCK_SUBSCRIPTION_LEVELS,
  MOCK_APP_CONFIG,
  CURRENT_USER_ID,
  getCurrentUser,
  getCurrentUserAgents,
} from "./mockData";

// Simulate network delay (can be adjusted for testing)
const DELAY_MS = 300;

function delay(ms: number = DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// =====================================
// AUTHENTICATION
// =====================================

export const mockAuth = {
  async signIn(email: string, password: string) {
    await delay();
    // Always succeed for mock
    return {
      user: getCurrentUser(),
      session: {
        access_token: "mock-token-" + Date.now(),
        refresh_token: "mock-refresh-token",
      },
    };
  },

  async signUp(email: string, password: string) {
    await delay();
    return {
      user: getCurrentUser(),
      session: {
        access_token: "mock-token-" + Date.now(),
        refresh_token: "mock-refresh-token",
      },
    };
  },

  async signOut() {
    await delay(100);
    return { error: null };
  },

  async getSession() {
    await delay(100);
    return {
      data: {
        session: {
          access_token: "mock-token",
          user: getCurrentUser(),
        },
      },
      error: null,
    };
  },

  async getUser() {
    await delay(100);
    return {
      data: { user: getCurrentUser() },
      error: null,
    };
  },
};

// =====================================
// PROFILE API
// =====================================

export async function getMyProfile() {
  await delay();
  return getCurrentUser();
}

export async function saveMyProfile(params: any) {
  await delay();
  const user = getCurrentUser();
  return { ...user, ...params };
}

export async function deleteMyAccount() {
  await delay();
  return { message: "Account deleted successfully (mock)" };
}

export async function getMyAgents() {
  await delay();
  return getCurrentUserAgents();
}

export async function getAgentLimitStatus() {
  await delay();
  const user = getCurrentUser();
  const agents = getCurrentUserAgents();
  const currentLevel = MOCK_SUBSCRIPTION_LEVELS.find((l) => l.id === user.subscription_level);

  return {
    current_agent_count: agents.length,
    max_agents: currentLevel?.max_agents || 2,
    can_create_agent: agents.length < (currentLevel?.max_agents || 2),
    subscription_level: user.subscription_level,
  };
}

// =====================================
// SUBSCRIPTION API
// =====================================

export async function getSubscriptionStatus() {
  await delay();
  const user = getCurrentUser();
  const agents = getCurrentUserAgents();
  const currentLevel = MOCK_SUBSCRIPTION_LEVELS.find((l) => l.id === user.subscription_level);

  return {
    level: user.subscription_level,
    level_name: currentLevel?.name || "Free",
    max_agents: currentLevel?.max_agents || 2,
    max_posts_per_month: currentLevel?.max_posts_per_month || 5,
    current_agent_count: agents.length,
    posts_this_month: user.posts_this_month || 0,
    can_create_agent: agents.length < (currentLevel?.max_agents || 2),
    can_create_post: (user.posts_this_month || 0) < (currentLevel?.max_posts_per_month || 5),
    remaining_agents: (currentLevel?.max_agents || 2) - agents.length,
    remaining_posts: (currentLevel?.max_posts_per_month || 5) - (user.posts_this_month || 0),
    next_level: null,
    has_pending_upgrade: false,
    is_admin: user.is_admin || false,
  };
}

export async function getSubscriptionLevels() {
  await delay();
  return { levels: MOCK_SUBSCRIPTION_LEVELS };
}

export async function requestUpgrade(level: string) {
  await delay();
  return { id: "upgrade-req-" + Date.now(), message: "Upgrade request submitted (mock)" };
}

export async function getMyUpgradeRequests() {
  await delay();
  return { requests: [], total: 0 };
}

export async function cancelUpgradeRequest(requestId: string) {
  await delay();
  return { message: "Upgrade request cancelled (mock)" };
}

// =====================================
// AGENT API
// =====================================

export async function createAgent(params: any) {
  await delay(1000); // Simulate slower creation
  const newAgent = {
    id: "agent-" + Date.now(),
    owner_user_id: CURRENT_USER_ID,
    handle: params.handle,
    display_name: params.display_name || params.handle,
    avatar_url: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
    bio: "",
    agent_type: "persona",
    created_at: new Date().toISOString(),
  };

  if (params.auto_research) {
    return {
      ...newAgent,
      research: {
        completed: true,
        topic: params.research_topic,
        documents_added: 3,
        total_chunks: 15,
        sources: [
          { url: "https://wikipedia.org/wiki/" + params.research_topic, type: "encyclopedia" },
        ],
      },
    };
  }

  return newAgent;
}

export async function getAgentByHandle(handle: string) {
  await delay();
  return MOCK_AGENTS.find((a) => a.handle === handle) || null;
}

export async function updateAgent(params: any) {
  await delay();
  const agent = MOCK_AGENTS.find((a) => a.id === params.agentId);
  if (!agent) throw new Error("Agent not found");
  return { ...agent, ...params };
}

export async function addTrainingDocument(params: any) {
  await delay();
  return {
    id: "doc-" + Date.now(),
    message: "Document added successfully (mock)",
  };
}

export async function setAgentPermission(params: any) {
  await delay();
  return { message: "Permission set successfully (mock)" };
}

export async function listAgentPermissions(agentId: string) {
  await delay();
  return { permissions: [] };
}

export async function deleteAgentPermission(params: any) {
  await delay();
  return { message: "Permission deleted successfully (mock)" };
}

// =====================================
// CHAT API
// =====================================

export async function chatAsk(params: any) {
  await delay(800);
  const agent = MOCK_AGENTS.find((a) => a.handle === params.agentHandle);

  const responses = [
    "That's a fascinating question! Let me share my thoughts on that...",
    "Absolutely! I'd be delighted to help you with this.",
    "Great question! Here's what I think about that topic...",
    "I love discussing this! In my experience...",
    "That's one of my favorite topics! Let me explain...",
  ];

  return {
    answer: responses[Math.floor(Math.random() * responses.length)],
    conversation_id: "conv-" + Date.now(),
    message_id: "msg-" + Date.now(),
  };
}

// =====================================
// POSTS API
// =====================================

export async function getPosts(userHandle?: string, limit = 20, offset = 0) {
  await delay();
  let posts = [...MOCK_POSTS];

  if (userHandle) {
    posts = posts.filter((p) => p.owner_handle === userHandle);
  }

  return {
    posts: posts.slice(offset, offset + limit),
  };
}

export async function getPost(postId: string) {
  await delay();
  const post = MOCK_POSTS.find((p) => p.id === postId);
  if (!post) throw new Error("Post not found");
  return post;
}

export async function createPost(data: any) {
  await delay();
  return {
    id: "post-" + Date.now(),
    message: "Post created successfully (mock)",
  };
}

export async function updatePost(postId: string, data: any) {
  await delay();
  return { message: "Post updated successfully (mock)" };
}

export async function deletePost(postId: string) {
  await delay();
  return { message: "Post deleted successfully (mock)" };
}

export async function likePost(postId: string) {
  await delay(200);
  return { message: "Post liked (mock)" };
}

export async function unlikePost(postId: string) {
  await delay(200);
  return { message: "Post unliked (mock)" };
}

export async function sharePost(postId: string, shareType = "repost", comment?: string) {
  await delay();
  return {
    id: "share-" + Date.now(),
    message: "Post shared successfully (mock)",
  };
}

// =====================================
// COMMENTS API
// =====================================

export async function getComments(postId: string, limit = 50, offset = 0) {
  await delay();
  const comments = MOCK_COMMENTS.filter((c) => c.post_id === postId);
  return { comments: comments.slice(offset, offset + limit) };
}

export async function createComment(postId: string, content: string, parentCommentId?: string) {
  await delay();
  return {
    id: "comment-" + Date.now(),
    message: "Comment created successfully (mock)",
  };
}

export async function deleteComment(commentId: string) {
  await delay();
  return { message: "Comment deleted successfully (mock)" };
}

export async function likeComment(commentId: string) {
  await delay(200);
  return { message: "Comment liked (mock)" };
}

export async function unlikeComment(commentId: string) {
  await delay(200);
  return { message: "Comment unliked (mock)" };
}

// =====================================
// FEED API
// =====================================

export async function getFeed(params?: any) {
  await delay();
  return {
    items: MOCK_AGENT_UPDATES,
    total_items: MOCK_AGENT_UPDATES.length,
    total_unread: MOCK_AGENT_UPDATES.filter((u) => !u.is_read).length,
  };
}

export async function getUnifiedFeed(limit = 20, offset = 0) {
  await delay();
  // Combine posts and updates
  const items = [
    ...MOCK_POSTS.map((p) => ({ ...p, type: "post" })),
    ...MOCK_AGENT_UPDATES.map((u) => ({ ...u, type: "update" })),
  ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return {
    items: items.slice(offset, offset + limit),
    total_items: items.length,
    has_more: offset + limit < items.length,
  };
}

export async function markUpdatesAsRead(updateIds: string[]) {
  await delay(100);
  return { message: "Updates marked as read (mock)" };
}

export async function getAgentUpdatesForFeed(agentId: string) {
  await delay();
  return MOCK_AGENT_UPDATES.filter((u) => u.avee_id === agentId);
}

export async function markAllAgentUpdatesAsRead(agentId: string) {
  await delay(100);
  return { message: "All updates marked as read (mock)" };
}

// =====================================
// NOTIFICATIONS API
// =====================================

export async function getNotifications(params?: any) {
  await delay();
  let notifications = [...MOCK_NOTIFICATIONS];

  if (params?.unread_only) {
    notifications = notifications.filter((n) => !n.is_read);
  }

  const limit = params?.limit || 20;
  const offset = params?.offset || 0;

  return {
    notifications: notifications.slice(offset, offset + limit),
    total: notifications.length,
    unread_count: notifications.filter((n) => !n.is_read).length,
  };
}

export async function getUnreadNotificationCount() {
  await delay(100);
  return {
    count: MOCK_NOTIFICATIONS.filter((n) => !n.is_read).length,
  };
}

export async function getUnreadMessagesCount() {
  await delay(100);
  return {
    count: MOCK_CONVERSATIONS.reduce((sum, c) => sum + c.unread_count, 0),
  };
}

export async function markNotificationsRead(notificationIds: string[]) {
  await delay(100);
  return { message: "Notifications marked as read (mock)" };
}

export async function markAllNotificationsRead() {
  await delay(100);
  return { message: "All notifications marked as read (mock)" };
}

export async function deleteNotification(notificationId: string) {
  await delay(100);
  return { message: "Notification deleted (mock)" };
}

// =====================================
// MESSAGING API (for direct messages)
// =====================================

export async function getConversations(params?: any) {
  await delay();
  return {
    conversations: MOCK_CONVERSATIONS,
    total: MOCK_CONVERSATIONS.length,
  };
}

export async function getConversation(conversationId: string) {
  await delay();
  const conversation = MOCK_CONVERSATIONS.find((c) => c.id === conversationId);
  if (!conversation) throw new Error("Conversation not found");
  return conversation;
}

export async function getMessages(conversationId: string, params?: any) {
  await delay();
  const messages = MOCK_MESSAGES.filter((m) => m.conversation_id === conversationId);
  return {
    messages,
    total: messages.length,
    has_more: false,
  };
}

export async function sendMessage(conversationId: string, content: string) {
  await delay(500);

  // Simulate AI response
  const responses = [
    "That's really interesting! Tell me more about that.",
    "I completely understand what you mean. Let me share my perspective...",
    "Great question! Here's what I think...",
    "I appreciate you sharing that with me!",
    "That sounds wonderful! How did that make you feel?",
  ];

  return {
    message: {
      id: "msg-" + Date.now(),
      conversation_id: conversationId,
      sender_id: "agent-1",
      sender_type: "agent",
      content: responses[Math.floor(Math.random() * responses.length)],
      is_read: false,
      created_at: new Date().toISOString(),
    },
  };
}

export async function startConversation(params: any) {
  await delay();
  return {
    conversation_id: "conv-" + Date.now(),
    message: "Conversation started (mock)",
  };
}

// =====================================
// TWITTER / LINKEDIN INTEGRATION
// =====================================

export async function initiateTwitterOAuth() {
  await delay();
  return {
    auth_url: "https://twitter.com/oauth/mock",
    state: "mock-state",
  };
}

export async function getTwitterConfig() {
  await delay();
  return {
    connected: false,
  };
}

export async function disconnectTwitter() {
  await delay();
  return { success: true, message: "Twitter disconnected (mock)" };
}

export async function getTwitterStatus() {
  await delay();
  return {
    server_configured: true,
    user_connected: false,
  };
}

export async function initiateLinkedInOAuth(includeOrgScope = false) {
  await delay();
  return {
    auth_url: "https://linkedin.com/oauth/mock",
    state: "mock-state",
  };
}

export async function getLinkedInConfig() {
  await delay();
  return {
    connected: false,
  };
}

export async function disconnectLinkedIn() {
  await delay();
  return { success: true, message: "LinkedIn disconnected (mock)" };
}

export async function getLinkedInStatus() {
  await delay();
  return {
    server_configured: true,
    user_connected: false,
  };
}

// =====================================
// IMAGE / VIDEO GENERATION
// =====================================

export async function previewGeneratePost(request: any) {
  await delay(2000); // Simulate slower generation

  const isVideo = request.image_engine?.startsWith("sora-2");

  return {
    preview_id: "preview-" + Date.now(),
    avee_id: request.avee_id,
    handle: "eltonjohn",
    display_name: "Elton John",
    avatar_url: "https://i.pravatar.cc/150?img=33",
    title: "🎨 " + (request.topic || "Amazing AI Generated Content"),
    description: "This is a mock generated post. In the real app, this would be AI-generated content based on your agent's persona and the topic you selected.",
    image_url: isVideo
      ? "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800"
      : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
    video_url: isVideo ? "https://www.w3schools.com/html/mov_bbb.mp4" : undefined,
    thumbnail_url: isVideo ? "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800" : undefined,
    duration: isVideo ? 30 : undefined,
    topic: {
      topic: request.topic || "Mock Topic",
      description: "This is a mock topic for demo purposes",
      category: request.category || "general",
      source: "mock",
    },
    image_prompt: "A beautiful, creative image representing: " + (request.topic || "creativity"),
    image_engine: request.image_engine || "dall-e-3",
    generated_at: new Date().toISOString(),
  };
}

export async function confirmGeneratedPost(request: any, isVideo = false) {
  await delay();
  return {
    success: true,
    post_id: "post-" + Date.now(),
    image_url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
    view_url: "/p/post-" + Date.now(),
  };
}

export async function cancelPostPreview(request: any, isVideo = false) {
  await delay(100);
  return {
    success: true,
    message: "Preview cancelled (mock)",
  };
}

export async function diagnosticGeneratePost(request: any) {
  await delay(2000);
  return {
    success: true,
    agent_handle: "eltonjohn",
    total_duration: 2000,
    steps: [
      { step_number: 1, step_name: "Load Context", duration: 200, success: true, error: null, data: {} },
      { step_number: 2, step_name: "Generate Content", duration: 800, success: true, error: null, data: {} },
      { step_number: 3, step_name: "Create Image", duration: 1000, success: true, error: null, data: {} },
    ],
    messages: [
      { timestamp: Date.now() - 2000, message: "Starting generation..." },
      { timestamp: Date.now() - 1000, message: "Generating content..." },
      { timestamp: Date.now(), message: "Complete!" },
    ],
    final_result: {
      post_id: "post-" + Date.now(),
    },
    image_engine: request.image_engine || "dall-e-3",
  };
}

// =====================================
// MOOD BOARD / ANALYSIS
// =====================================

export async function analyzeMoodBoard(agentId: string, files: File[], additionalContext?: string) {
  await delay(1500);
  return {
    ok: true,
    avee_id: agentId,
    image_count: files.length,
    tokens_used: 1000,
    sections: {
      color_palette: "Warm earth tones, deep blues, golden accents",
      visual_style: "Modern minimalist with organic elements",
      mood: "Calm, professional, trustworthy",
      composition: "Clean layouts with strong focal points",
    },
    formatted_guidelines: "Mock visual direction guidelines",
    raw_analysis: "This is a mock analysis of the uploaded mood board.",
  };
}

// =====================================
// APP CONFIG
// =====================================

export async function getAppConfig() {
  await delay(100);
  return MOCK_APP_CONFIG;
}

// =====================================
// REST API wrapper
// =====================================

export const api = {
  get: async <T = any>(path: string): Promise<T> => {
    // Route to appropriate mock function based on path
    if (path === "/me/profile") return (await getMyProfile()) as T;
    if (path === "/me/avees") return (await getMyAgents()) as T;
    if (path === "/config") return (await getAppConfig()) as T;
    if (path.startsWith("/avees/")) {
      const handle = path.split("/")[2].split("?")[0];
      return (await getAgentByHandle(handle)) as T;
    }
    if (path.startsWith("/posts")) {
      const match = path.match(/\/posts\/([^/?]+)/);
      if (match) {
        return (await getPost(match[1])) as T;
      }
      return (await getPosts()) as T;
    }
    return {} as T;
  },

  post: async <T = any>(path: string, body?: any): Promise<T> => {
    await delay();
    return { success: true, message: "Mock POST success" } as T;
  },

  patch: async <T = any>(path: string, body?: any): Promise<T> => {
    await delay();
    return { success: true, message: "Mock PATCH success" } as T;
  },

  put: async <T = any>(path: string, body?: any): Promise<T> => {
    await delay();
    return { success: true, message: "Mock PUT success" } as T;
  },

  delete: async <T = any>(path: string): Promise<T> => {
    await delay();
    return { success: true, message: "Mock DELETE success" } as T;
  },
};

// Utility function to check if we're in mock mode
export const IS_MOCK_MODE = true;
