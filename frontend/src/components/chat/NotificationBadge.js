import React from 'react';
import { useChat } from '../../context/ChatContext';

export default function NotificationBadge() {
  const { notifications, clearNotifications } = useChat();

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="fixed right-3 top-16 z-50 max-w-sm space-y-2 sm:right-5 sm:top-20">
      {notifications.slice(-3).map((notification, index) => (
        <button
          type="button"
          key={`${notification.senderID}-${notification.timestamp}-${index}`}
          className="w-full rounded-2xl border border-line/60 bg-surface/95 px-4 py-3 text-left shadow-elevated backdrop-blur-md transition-all duration-200 hover:border-accent/40 hover:shadow-card"
          onClick={clearNotifications}
        >
          <div className="text-sm font-semibold text-ink">Tin nhắn mới</div>
          <div className="mt-0.5 text-2xs text-ink-muted">
            Từ {notification.senderID.substring(0, 8)}…
          </div>
          <div className="mt-2 line-clamp-2 text-sm text-ink-muted">
            {notification.message.length > 80 ? `${notification.message.substring(0, 80)}…` : notification.message}
          </div>
          <div className="mt-2 text-2xs font-medium text-accent">Nhấn để đóng</div>
        </button>
      ))}

      {notifications.length > 3 && (
        <div className="rounded-2xl border border-line bg-elevated px-4 py-3 text-center shadow-card">
          <div className="text-sm font-medium text-ink">+{notifications.length - 3} tin khác</div>
          <button type="button" onClick={clearNotifications} className="mt-1 text-xs font-semibold text-accent underline-offset-2 hover:underline">
            Xóa tất cả
          </button>
        </div>
      )}
    </div>
  );
}
