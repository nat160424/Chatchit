import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { TrashIcon } from '@heroicons/react/24/outline';
import { canDeleteMessage } from '../../utils/messageHelpers';

const formatMessageTime = (timestamp) => {
  if (!timestamp) {
    return 'Vừa xong';
  }

  const messageDate = new Date(timestamp);
  const now = new Date();

  if (isNaN(messageDate.getTime())) {
    return 'Vừa xong';
  }

  const diffInMs = now - messageDate;
  const diffInSeconds = Math.floor(diffInMs / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInSeconds < 10) {
    return 'Vừa xong';
  }
  if (diffInSeconds < 60) {
    return `${diffInSeconds}s`;
  }
  if (diffInMinutes < 60) {
    return `${diffInMinutes} phút`;
  }
  if (diffInHours < 24) {
    return `${diffInHours} giờ`;
  }
  if (diffInDays < 7) {
    return `${diffInDays} ngày`;
  }
  return messageDate.toLocaleDateString();
};

export default function Message({ message }) {
  const { user } = useAuth();
  const { deleteMessage } = useChat();
  const [isDeleting, setIsDeleting] = useState(false);

  if (!message) return null;

  const isFromCurrentUser = message.sender_id === user?.id;
  const isDecrypted = message.isDecrypted !== false;
  const deletable = isFromCurrentUser && canDeleteMessage(message);

  const handleDeleteMessage = async (e) => {
    e.stopPropagation();
    if (!message.id || isDeleting || !deletable) return;

    const confirmed = window.confirm('Xóa tin nhắn này?');
    if (!confirmed) return;

    setIsDeleting(true);
    try {
      const result = await deleteMessage(message.id);
      if (!result.success) {
        alert('Không thể xóa tin nhắn: ' + result.error);
      }
    } catch (error) {
      alert('Lỗi khi xóa tin nhắn');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className={`group mb-4 flex ${isFromCurrentUser ? 'justify-end' : 'justify-start'}`}>
      <div className="flex max-w-[min(100%,28rem)] items-end gap-2 sm:max-w-md lg:max-w-lg">
        <div
          className={`rounded-message px-3.5 py-2.5 shadow-message transition-shadow duration-200 dark:shadow-message-dark sm:px-4 sm:py-3 ${
            isFromCurrentUser
              ? 'rounded-br-md bg-gradient-to-br from-coral to-coral-hover text-bubble-user-text dark:bg-none dark:bg-bubble-user'
              : 'rounded-bl-md border border-line/90 bg-bubble-ai text-bubble-ai-text dark:border-line'
          }`}
        >
          <p className="whitespace-pre-wrap break-words font-display text-[15px] leading-relaxed">
            {isDecrypted ? message.text || '[Tin nhắn trống]' : '[Tin nhắn được mã hóa]'}
          </p>
          <p
            className={`mt-1.5 text-2xs font-medium sm:text-xs ${
              isFromCurrentUser ? 'text-white/80' : 'text-ink-muted'
            }`}
          >
            {formatMessageTime(message.created_at)}
          </p>
        </div>
        {deletable && (
          <button
            type="button"
            onClick={handleDeleteMessage}
            disabled={isDeleting}
            className="mb-1 rounded-lg p-1.5 text-ink-muted transition-all duration-200 hover:bg-danger/10 hover:text-danger sm:opacity-0 sm:group-hover:opacity-100"
            title="Xóa tin nhắn (trong 10 phút)"
          >
            {isDeleting ? (
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              <TrashIcon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
