import { Dispatch } from '@reduxjs/toolkit';
import {
  acceptRequestFriend,
  deleteRequestFriend,
  getUserByUserName,
  sendRequestFriend,
  updateDocumentUsers,
  uploadProfileImage,
} from '@/lib/firebase/API';
import { usersSliceAction } from '@/store/users';
import { authSliceAction } from '@/store/auth';
import { toast } from 'react-hot-toast';
import { DocumentData } from 'firebase/firestore';
import { hideLoading, showLoading } from 'react-redux-loading-bar';
import { RootState } from '@/store';
import { t } from '@/lib/i18n';

function asyncSearchUsers(username: string) {
  return async (dispatch: Dispatch) => {
    try {
      dispatch(showLoading());
      const res = await getUserByUserName(username);
      dispatch(usersSliceAction.searchUsers(res.data));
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

function asyncUpdateUser(uid: string, data: DocumentData) {
  return async (dispatch: Dispatch) => {
    try {
      const promise = updateDocumentUsers(uid, data);

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('Saved', 'Tersimpan'),
        error: t('Failed', 'Gagal'),
      });

      const res = promise;
      dispatch(authSliceAction.updateCurrentUser(data));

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

function asyncUpdateImageUser({ uid, displayName, file }: DocumentData) {
  return async (dispatch: Dispatch) => {
    if (!file) {
      return;
    }

    if (file.size > 2000000) {
      return toast.error(t('Please select an image smaller than 2 MB', 'Pilih gambar dengan ukuran kurang dari 2 MB'));
    }
    try {
      const promise = uploadProfileImage({ uid, displayName, file });

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('Photo changed successfully', 'Foto berhasil diubah'),
        error: t('Failed to upload photo', 'Gagal mengunggah foto'),
      });

      const res = await promise;
      await dispatch(authSliceAction.updateCurrentUser({ photoURL: res }));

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

function asyncAddNewFriends(uid: string) {
  return async (dispatch: Dispatch, getState: () => RootState) => {
    const { users } = getState();

    const checkUserHasAdd = users.listFriends.filter(
      (item: DocumentData) => item.userId === uid
    );

    try {
      if (checkUserHasAdd.length > 0)
        throw new Error(t('You have already sent a request to this user', 'Anda sudah mengirim permintaan ke pengguna ini'));

      const promise = sendRequestFriend(uid);

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('Request sent successfully', 'Permintaan berhasil dikirim'),
        error: t('Failed', 'Gagal'),
      });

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

function asyncRejectFriend(uid: string) {
  return async () => {
    try {
      const promise = deleteRequestFriend(uid);

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('Removed successfully', 'Berhasil dihapus'),
        error: t('Failed', 'Gagal'),
      });

      await promise;
    } catch (err) {
      if (err instanceof Error) {
        console.log('Unexpected error', err.message);
      } else {
        console.log('Unexpected error', err);
      }
      toast.error(t('Something went wrong', 'Terjadi kesalahan'));
    }
  };
}

function asyncAcceptFriend({ uid, displayName, photoURL }: DocumentData) {
  return async () => {
    try {
      const promise = acceptRequestFriend({ uid, displayName, photoURL });

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success: t('New chat successfully added', 'Obrolan baru berhasil ditambahkan'),
        error: t('Failed to add a new chat', 'Gagal menambahkan obrolan baru'),
      });

      const res = await promise;
      return res;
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
export {
  asyncSearchUsers,
  asyncUpdateUser,
  asyncUpdateImageUser,
  asyncAddNewFriends,
  asyncRejectFriend,
  asyncAcceptFriend,
};
