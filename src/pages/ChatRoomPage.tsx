import React from 'react';
import { useParams } from 'react-router-dom';
import useRestoreChat from '@/lib/hooks/useRestoreChat';
import ChatsPage from '@/pages/ChatsPage';
import GroupsPage from '@/pages/GroupsPage';

/**
 * Desktop route for an opened chat (`/chat/:chatId` or `/group/:chatId`).
 * The left pane shows the matching list; the right pane (Layout) shows the
 * messages once the chat has been restored from the URL.
 */
const ChatRoomPage: React.FC<{ isGroup?: boolean }> = ({ isGroup = false }) => {
  const { chatId } = useParams();
  useRestoreChat(chatId, isGroup ? 'group' : 'personal');

  return isGroup ? <GroupsPage /> : <ChatsPage />;
};

export default ChatRoomPage;
