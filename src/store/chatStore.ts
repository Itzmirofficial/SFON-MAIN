import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { persist } from 'zustand/middleware';

export type MessageRole = 'user' | 'assistant' | 'system';

interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isOpen: boolean;
  isTyping: boolean;
  isSoundEnabled: boolean;
  unreadCount: number;
  addMessage: (role: MessageRole, content: string) => void;
  toggleChat: () => void;
  setTyping: (typing: boolean) => void;
  clearMessages: () => void;
  toggleSound: () => void;
  markAsRead: () => void;
}

const INITIAL_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content: "👋 Hello! I'm your SFON AI assistant. I can help you with:\n\n" +
    "- Information about our services\n" +
    "- Technical support and inquiries\n" +
    "- Scheduling consultations\n" +
    "- Product demonstrations\n\n" +
    "How can I assist you today?",
  timestamp: new Date(),
};

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [INITIAL_MESSAGE],
      isOpen: false,
      isTyping: false,
      isSoundEnabled: true,
      unreadCount: 0,
      addMessage: (role, content) =>
        set((state) => ({
          messages: [
            ...state.messages,
            {
              id: nanoid(),
              role,
              content,
              timestamp: new Date(),
            },
          ],
          unreadCount: state.isOpen ? 0 : state.unreadCount + (role === 'assistant' ? 1 : 0),
        })),
      toggleChat: () =>
        set((state) => ({
          isOpen: !state.isOpen,
          unreadCount: 0,
        })),
      setTyping: (typing) => set({ isTyping: typing }),
      clearMessages: () => set({ messages: [INITIAL_MESSAGE] }),
      toggleSound: () => set((state) => ({ isSoundEnabled: !state.isSoundEnabled })),
      markAsRead: () => set({ unreadCount: 0 }),
    }),
    {
      name: 'sfon-chat-store',
    }
  )
);