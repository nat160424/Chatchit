import React, { useEffect, useRef } from 'react';
import { useChat } from '../../context/ChatContext';
import Message from './Message';

export default function MessageList() {
  const { messages, currentChat, isLoading } = useChat();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!currentChat) {
    return (
      <div className="flex h-full min-h-[12rem] flex-1 flex-col items-center justify-center bg-chat/20 px-6 py-12">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-muted shadow-soft ring-1 ring-accent/20">
            <span className="text-2xl">💬</span>
          </div>
          <p className="text-lg font-semibold text-ink">Chọn một cuộc trò chuyện</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Chọn từ danh sách bên trái hoặc tìm người dùng để bắt đầu.
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center bg-chat/15 px-4 py-12">
        <div className="text-center">
          <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-line border-t-accent" />
          <p className="text-sm font-medium text-ink-muted">Đang tải tin nhắn...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-6">
      {messages.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12">
          <div className="max-w-xs text-center">
            <p className="text-lg font-semibold text-ink">Chưa có tin nhắn</p>
            <p className="mt-2 text-sm text-ink-muted">Gửi tin nhắn để bắt đầu cuộc trò chuyện.</p>
          </div>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
}
