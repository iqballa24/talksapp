import { changeStatusChat } from '@/lib/firebase/API';
import { chatsSliceAction } from '@/store/chats';
import { Dispatch } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { t } from '@/lib/i18n';

function asycnChangeStatusChat(uid: string, status: string) {
  return async (dispatch: Dispatch) => {
    try {
      const promise = changeStatusChat(uid, status);

      toast.promise(promise, {
        loading: t('Loading...', 'Memuat...'),
        success:
          status === 'archive'
            ? t('Chat archived', 'Obrolan diarsipkan')
            : t('Chat unarchived', 'Obrolan batal diarsipkan'),
        error:
          status === 'archive'
            ? t('Failed to archive the chat', 'Gagal mengarsipkan obrolan')
            : t('Failed to unarchive the chat', 'Gagal membatalkan arsip obrolan'),
      });

      const res = await promise;
      dispatch(chatsSliceAction.toggleStatusChat(status));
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

export { asycnChangeStatusChat };
