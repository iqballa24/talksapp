import { useAppSelector } from '@/lib/hooks/useRedux';
import React from 'react';

const WrapperMessages: React.FC<{ children: React.ReactElement[] }> = ({
  children,
}) => {
  const { ui, chats } = useAppSelector((state) => state);
  const { language, accentColor } = ui;
  const { selectedChat } = chats;

  return (
    <div className="relative hidden md:flex flex-col md:w-6/12 lg:w-8/12 bg-grey-secondary dark:bg-dark">
      {!selectedChat.chatId && (
        <div className={`w-full h-full border-b-4 border-${accentColor}`}>
          <div className="absolute w-full max-w-md top-2/4 left-2/4 -translate-x-2/4 -translate-y-2/4 flex flex-col justify-center items-center text-center text-dark-secondary dark:text-grey select-none">
            <img
              src={`/cuate-${accentColor}.png`}
              alt=""
              className="w-3/4 py-8"
            />
            <h1 className="text-3xl mb-3">TalksApp Web</h1>
            <p className="text-sm font-light">
              {language === 'en'
                ? 'Stay connected to the internet to send and receive messages.'
                : 'Tetap terhubung ke internet untuk mengirim dan menerima pesan.'}
            </p>
            <p className="text-sm font-light">
              {language === 'en'
                ? 'Use TalksApp Web on up to 4 linked devices at the same time.'
                : 'Gunakan TalksApp Web di hingga 4 perangkat tertaut secara bersamaan.'}
            </p>
          </div>
        </div>
      )}
      {selectedChat.chatId && children}
    </div>
  );
};

export default WrapperMessages;
