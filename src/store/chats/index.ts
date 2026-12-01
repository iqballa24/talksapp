import { userTypes } from '@/lib/types';
import { createSlice } from '@reduxjs/toolkit';

export type chatsSliceTypes = {
  list: {
    status: string;
    chatId: string;
    date: number;
    userInfo: userTypes;
  }[];
  isLoaded: boolean;
  hasArchive: boolean;
  selectedChat: {
    chatId: string | null;
    status: string;
    isGroup: boolean;
  };
  filter: string;
  isSort: boolean;
};

const initialState: chatsSliceTypes = {
  list: [],
  selectedChat: {
    chatId: null,
    status: '',
    isGroup: false,
  },
  isLoaded: false,
  hasArchive: false,
  filter: '',
  isSort: false,
};

const chatsSlice = createSlice({
  name: 'chats',
  initialState,
  reducers: {
    receiveChatsUser(state, { payload }) {
      state.list = payload;
      state.isLoaded = true;
    },

    resetChatsState(state) {
      state.list = [];
      state.isLoaded = false;
      state.selectedChat = {
        chatId: null,
        status: '',
        isGroup: false,
      };
    },

    selectChat(state, { payload }) {
      state.selectedChat.chatId = payload.chatId;
      state.selectedChat.status = payload.status;
      state.selectedChat.isGroup = payload.isGroup;
    },

    closeChat(state) {
      state.selectedChat = { chatId: null, status: '', isGroup: false };
    },

    toggleStatusChat(state, { payload }) {
      state.selectedChat.status = payload;
    },

    changeFilterChat(state, { payload }) {
      state.filter = payload;
    },

    toggleSortChat(state) {
      state.isSort = !state.isSort;
    },

    hasArchive(state, { payload }) {
      state.hasArchive = payload;
    },
  },
});

export const chatsSliceAction = chatsSlice.actions;
export default chatsSlice;
