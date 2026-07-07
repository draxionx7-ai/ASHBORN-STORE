import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
}

interface ChatState {
  messages: ChatMessage[];
  activeChatUser: string | null;
  isChatOpen: boolean;
  openChat: (userId: string) => void;
  closeChat: () => void;
  sendMessage: (senderId: string, receiverId: string, text: string) => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [],
      activeChatUser: null,
      isChatOpen: false,
      openChat: (userId) => set({ activeChatUser: userId, isChatOpen: true }),
      closeChat: () => set({ isChatOpen: false, activeChatUser: null }),
      sendMessage: (senderId, receiverId, text) => set((state) => ({
        messages: [...state.messages, {
          id: Date.now().toString() + Math.random().toString(),
          senderId,
          receiverId,
          text,
          timestamp: new Date().toISOString()
        }]
      }))
    }),
    {
      name: 'ashborn-p2p-chat'
    }
  )
);
