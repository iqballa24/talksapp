import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/lib/hooks/useRedux';
import { chatsSliceAction } from '@/store/chats';
import { usersSliceAction } from '@/store/users';
import { groupsSliceAction } from '@/store/groups';
import { asyncGetDetailMember } from '@/store/groups/action';

type ChatKind = 'personal' | 'group' | 'any';

/**
 * Makes the URL the source of truth for the opened chat. After a refresh the
 * redux selection is empty, so once the chat/group lists have been loaded this
 * hook selects the chat that matches `chatId`.
 */
const useRestoreChat = (chatId: string | undefined, kind: ChatKind = 'any') => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { chats, group } = useAppSelector((state) => state);
  const selectedId = chats.selectedChat.chatId;

  useEffect(() => {
    if (!chatId || selectedId === chatId) return;

    if (kind !== 'group') {
      const chat = chats.list.find((item) => item.chatId === chatId);
      if (chat) {
        const { uid, displayName, about, photoURL, email } = chat.userInfo;
        dispatch(
          chatsSliceAction.selectChat({
            chatId,
            status: chat.status,
            isGroup: false,
          })
        );
        dispatch(
          usersSliceAction.selectUser({ uid, displayName, about, photoURL, email })
        );
        return;
      }
    }

    if (kind !== 'personal') {
      const found = group.list.find((item) => item.idGroup === chatId);
      if (found) {
        dispatch(
          chatsSliceAction.selectChat({
            chatId,
            status: 'active',
            isGroup: true,
          })
        );
        dispatch(groupsSliceAction.selectGroup({ ...found.groupInfo }));
        // Group pages load members themselves; the mobile message page does not.
        if (kind === 'any') {
          dispatch(asyncGetDetailMember(found.groupInfo.member));
        }
        return;
      }
    }

    // Not found: go back to the base path once the relevant lists are loaded.
    const loaded =
      (kind === 'group' || chats.isLoaded) &&
      (kind === 'personal' || group.isLoaded);
    if (loaded) navigate('/', { replace: true });
  }, [
    chatId,
    selectedId,
    kind,
    chats.list,
    chats.isLoaded,
    group.list,
    group.isLoaded,
    dispatch,
    navigate,
  ]);
};

export default useRestoreChat;
