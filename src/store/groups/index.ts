import { groupInfoTypes, userTypes } from '@/lib/types';
import { createSlice } from '@reduxjs/toolkit';

export type groupsSliceTypes = {
  list: {
    idGroup: string;
    invitedBy: string;
    status: string;
    groupInfo: groupInfoTypes;
    date: number;
  }[];
  isLoaded: boolean;
  detailMember: userTypes[];
  selectedGroup: groupInfoTypes;
};

const initialState: groupsSliceTypes = {
  list: [],
  selectedGroup: {
    idGroup: '',
    subject: '',
    description: '',
    photoURL: '',
    createdAt: 0,
    createdBy: '',
    member: [],
  },
  detailMember: [],
  isLoaded: false,
};

const groupsSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {
    receiveListGroups(state, { payload }) {
      state.list = payload;
      state.isLoaded = true;
    },
    receiveDetailMember(state, { payload }) {
      state.detailMember = payload;
    },
    selectGroup(state, { payload }) {
      state.selectedGroup = payload;
    },
    addMember(state, { payload }) {
      state.selectedGroup.member.push(payload);
    },
    setPhotoSelectedGroup(state, { payload }) {
      state.selectedGroup.photoURL = payload;
    },
    setSubjectSelectedGroup(state, { payload }) {
      state.selectedGroup.subject = payload;
    },
    setDescriptionSelectedGroup(state, { payload }) {
      state.selectedGroup.description = payload;
    },
  },
});

export const groupsSliceAction = groupsSlice.actions;
export default groupsSlice;
