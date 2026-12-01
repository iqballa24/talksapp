import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/lib/hooks/useRedux';
import { chatsSliceAction } from '@/store/chats';

// Pages where closing the selected chat is safe (others redirect without one).
const CLOSABLE = /^\/(chat\/|group\/|message\/|groups$|archive$|$)/;

/** Closes the selected chat when Escape is pressed. */
const useCloseChatOnEscape = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { chatId, isGroup } = useAppSelector((s) => s.chats.selectedChat);

  useEffect(() => {
    if (!chatId || !CLOSABLE.test(pathname)) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;

      dispatch(chatsSliceAction.closeChat());
      if (/^\/(chat|group|message)\//.test(pathname)) {
        navigate(isGroup ? '/groups' : '/', { replace: true });
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [chatId, isGroup, pathname, dispatch, navigate]);
};

export default useCloseChatOnEscape;
