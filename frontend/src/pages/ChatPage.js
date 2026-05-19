import React, { useState } from 'react';
import { useChat } from '../context/ChatContext';
import ChatSidebar from '../components/chat/ChatSidebar';
import MessageList from '../components/chat/MessageList';
import MessageInput from '../components/chat/MessageInput';
import Header from '../components/layout/Header';
import NotificationBadge from '../components/chat/NotificationBadge';

export default function ChatPage() {
  const { currentChat, error } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen flex-col bg-page-gradient transition-colors duration-300">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex min-h-0 flex-1 overflow-hidden lg:gap-0 lg:p-0">
        <div className="hidden h-full min-h-0 w-80 shrink-0 md:flex md:pl-3 md:pt-3 md:pb-3 lg:pl-4 lg:pt-4 lg:pb-4">
          <ChatSidebar />
        </div>

        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <button
              type="button"
              aria-label="Đóng danh sách"
              className="min-h-0 flex-1 bg-overlay/40 backdrop-blur-[2px] transition-opacity"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="h-full max-w-[min(100%,20rem)] shadow-elevated">
              <ChatSidebar onClose={() => setSidebarOpen(false)} />
            </div>
          </div>
        )}

        <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-transparent px-1 pb-1 pt-0 sm:px-2 md:px-3 md:pb-3 md:pt-3 lg:px-4 lg:pb-4 lg:pt-4">
          {error && (
            <div className="alert-error mx-3 my-3 shrink-0 md:mx-4">
              {error}
            </div>
          )}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-line/60 bg-chat/50 shadow-soft backdrop-blur-sm dark:border-line dark:bg-chat/40 lg:rounded-3xl">
            <MessageList />
            {currentChat && <MessageInput />}
          </div>
        </div>
      </div>
      <NotificationBadge />
    </div>
  );
}
