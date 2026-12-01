import { messageTypes } from '@/lib/types';
import { createSlice } from '@reduxjs/toolkit';

type SliceState = {
  data: messageTypes[];
  filter: string;
  isLoaded: boolean;
};

const messagesSlice = createSlice({
  name: 'messages',
  initialState: { data: [], filter: '', isLoaded: false } as SliceState,
  reducers: {
    clearMessages(state) {
      state.data = [];
      state.isLoaded = false;
    },
    receiveMessages(state, { payload }) {
      state.data = payload;
      state.isLoaded = true;
    },
    changeFilterMessage(state, { payload }) {
      state.filter = payload;
    },
  },
});

export const messageSliceAction = messagesSlice.actions;
export default messagesSlice;
