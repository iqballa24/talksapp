import {
  createGroup,
  leaveGroup,
  getDetailMember,
  sendRequestMember,
  updateDocument,
  updateProfileGroup,
} from '@/lib/firebase/API';
import { RootState } from '@/store';
import { chatsSliceAction } from '@/store/chats';
import { groupsSliceAction } from '@/store/groups';
import { Dispatch } from '@reduxjs/toolkit';
import { DocumentData } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import { t } from '@/lib/i18n';

function asyncCreateNewGroup({ subject, description, photo }: DocumentData) {
  return async () => {
    try {
      if (!photo) throw Error(t('Upload a group picture first', 'Unggah foto grup terlebih dahulu'));
      if (subject === '') throw Error(t('Set your group name', 'Isi nama grup terlebih dahulu'));

      const promise = createGroup({ subject, description, photo });

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('New group successfully added', 'Grup baru berhasil dibuat'),
        error: t('Failed to add a new group', 'Gagal membuat grup baru'),
      });

      await promise;
      return true;
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error(t('Something went wrong', 'Terjadi kesalahan'));
        console.log('Unexpected error', err);
      }
      return false;
    }
  };
}

function asyncGetDetailMember(member: string[]) {
  return async (dispatch: Dispatch) => {
    try {
      dispatch(showLoading());

      const res = await getDetailMember(member);
      const data = res.map((item) => item[0]);

      dispatch(groupsSliceAction.receiveDetailMember(data));
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error(t('Something went wrong', 'Terjadi kesalahan'));
        console.log('Unexpected error', err);
      }
    } finally {
      dispatch(hideLoading());
    }
  };
}

function asyncAddNewMembers(uid: string) {
  return async (dispatch: Dispatch, getState: () => RootState) => {
    const { group } = getState();

    const data = { member: [...group.selectedGroup.member, uid] };

    const checkUserHasAdd = group.selectedGroup.member.includes(uid);

    try {
      if (checkUserHasAdd) throw new Error(t('User has already been added', 'Pengguna sudah ditambahkan'));

      const promise = sendRequestMember({
        uid,
        idGroup: group.selectedGroup.idGroup,
        data,
      });

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('Member added successfully', 'Anggota berhasil ditambahkan'),
        error: t('Failed', 'Gagal'),
      });

      dispatch(groupsSliceAction.addMember(uid));

      await promise;
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error(t('Something went wrong', 'Terjadi kesalahan'));
        console.log('Unexpected error', err);
      }
    }
  };
}

function asyncUpdateImageGroup({ id, subject, file }: DocumentData) {
  return async (dispatch: Dispatch) => {
    if (!file) {
      return;
    }

    if (file.size > 2000000) {
      return toast.error(t('Please select an image smaller than 2 MB', 'Pilih gambar dengan ukuran kurang dari 2 MB'));
    }

    try {
      const promise = updateProfileGroup({ id, subject, file });

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('Photo changed successfully', 'Foto berhasil diubah'),
        error: t('Failed to upload photo', 'Gagal mengunggah foto'),
      });

      const res = await promise;
      dispatch(groupsSliceAction.setPhotoSelectedGroup(res));
      return res;
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error(t('Oops, something went wrong', 'Ups, terjadi kesalahan'));
        console.log('Unexpected error', err);
      }
    }
  };
}

function asyncUpdateGroup(id: string, data: DocumentData) {
  return async (dispatch: Dispatch) => {
    try {
      const promise = updateDocument({ collection: 'groups', data, id });

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('Saved', 'Tersimpan'),
        error: t('Failed', 'Gagal'),
      });

      const res = promise;

      dispatch(groupsSliceAction.setSubjectSelectedGroup(data.subject));
      dispatch(groupsSliceAction.setDescriptionSelectedGroup(data.description));

      return res;
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error(t('Oops, something went wrong', 'Ups, terjadi kesalahan'));
        console.log('Unexpected error', err);
      }
    }
  };
}

function asyncLeaveGroup() {
  return async (dispatch: Dispatch, getState: () => RootState) => {
    const { group, auth } = getState();
    const idGroup = group.selectedGroup.idGroup;
    const idUser = auth.user.uid;

    toast.success(t('You have left the group', 'Anda telah keluar dari grup'));

    const newListGroup = group.list.filter((item) => item.idGroup !== idGroup);

    dispatch(groupsSliceAction.receiveListGroups(newListGroup));
    dispatch(chatsSliceAction.resetChatsState());

    try {
      const data = {
        member: group.selectedGroup.member.filter((item) => item !== idUser),
      };

      const res = await leaveGroup({
        collection: 'usersGroups',
        idUser,
        idGroup,
        data,
      });
      return res;
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error(t('Oops, something went wrong', 'Ups, terjadi kesalahan'));
        console.log('Unexpected error', err);
      }
    }
  };
}

export {
  asyncCreateNewGroup,
  asyncGetDetailMember,
  asyncAddNewMembers,
  asyncUpdateImageGroup,
  asyncUpdateGroup,
  asyncLeaveGroup,
};
