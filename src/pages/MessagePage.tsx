import {
  HeaderMessages,
  FooterMessages,
  Messages,
} from '@/components/Messages';
import { useAppSelector } from '@/lib/hooks/useRedux';
import useWindowSize from '@/lib/hooks/useWindowSize';
import useListenerChats from '@/lib/hooks/useListenerChats';
import useListenerGroups from '@/lib/hooks/useListenerGroups';
import useRestoreChat from '@/lib/hooks/useRestoreChat';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const MessagePage = () => {
  const size = useWindowSize();
  const navigate = useNavigate();
  const { chatId } = useParams();
  const { chats, auth } = useAppSelector((state) => state);
  const { selectedChat } = chats;

  // This page can be opened directly (refresh), so it loads its own lists.
  useListenerChats(auth.user.uid);
  useListenerGroups(auth.user.uid);
  useRestoreChat(chatId);

  useEffect(() => {
    // On wide screens the chat is shown next to the list instead.
    if (selectedChat.chatId && size.width > 560) {
      const base = selectedChat.isGroup ? 'group' : 'chat';
      navigate(`/${base}/${selectedChat.chatId}`, { replace: true });
    }
  }, [selectedChat.chatId, selectedChat.isGroup, size.width]);

  if (!selectedChat.chatId) return null;

  return (
    <>
      <HeaderMessages />
      <Messages />
      <FooterMessages />
    </>
  );
};

export default MessagePage;
