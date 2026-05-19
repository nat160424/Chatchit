import React, { useState, useRef } from 'react';
import { useChat } from '../../context/ChatContext';
import { useTheme } from '../../context/ThemeContext';
import { PaperAirplaneIcon, FaceSmileIcon } from '@heroicons/react/24/outline';
import EmojiPicker from 'emoji-picker-react';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const { currentChat, sendMessage } = useChat();
  const { isDark } = useTheme();
  const inputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || !currentChat || isSending) return;

    setIsSending(true);
    const result = await sendMessage(currentChat.user_id, message.trim());

    if (result.success) {
      setMessage('');
      setShowEmojiPicker(false);
    }
    setIsSending(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const onEmojiClick = (emojiData) => {
    const cursor = inputRef.current.selectionStart;
    const text = message;
    const before = text.substring(0, cursor);
    const after = text.substring(cursor);
    const newText = before + emojiData.emoji + after;

    setMessage(newText);

    setTimeout(() => {
      inputRef.current.focus();
      const newCursor = cursor + emojiData.emoji.length;
      inputRef.current.setSelectionRange(newCursor, newCursor);
    }, 10);
  };

  if (!currentChat) {
    return null;
  }

  return (
    <div className="shrink-0 border-t border-line/80 bg-surface/80 px-3 py-3 backdrop-blur-md sm:px-5 sm:py-4">
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-4xl items-end gap-2 sm:gap-3">
        <div className="relative min-w-0 flex-1">
          <div className="flex items-end gap-2 sm:gap-3">
            <div className="relative min-w-0 flex-1 font-display">
              <textarea
                ref={inputRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Nhắn ${currentChat.username}...`}
                className="input-chat font-display"
                rows={1}
                style={{
                  minHeight: '52px',
                  height: 'auto',
                  overflowY: message.split('\n').length > 3 ? 'scroll' : 'hidden',
                }}
                onInput={(e) => {
                  e.target.style.height = 'auto';
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 128)}px`;
                }}
                disabled={isSending}
              />

              <button
                type="button"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="absolute bottom-3 right-3 rounded-lg p-1.5 text-ink-muted transition-colors duration-200 hover:bg-accent-muted hover:text-accent"
                title="Thêm emoji"
              >
                <FaceSmileIcon className="h-5 w-5" />
              </button>
            </div>

            <button
              type="submit"
              disabled={!message.trim() || isSending}
              className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-card focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
              title="Gửi tin nhắn"
            >
              {isSending ? (
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <PaperAirplaneIcon className="h-5 w-5 -rotate-45" />
              )}
            </button>
          </div>

          {showEmojiPicker && (
            <div className="absolute bottom-full right-0 z-50 mb-2 sm:right-14">
              <div className="rounded-2xl border border-line bg-surface/95 p-2 shadow-elevated backdrop-blur-md">
                <EmojiPicker
                  onEmojiClick={onEmojiClick}
                  width={320}
                  height={380}
                  searchDisabled={false}
                  skinTonesDisabled={false}
                  previewConfig={{
                    showPreview: false,
                  }}
                  theme={isDark ? 'dark' : 'light'}
                />
                <div className="mt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setShowEmojiPicker(false)}
                    className="text-xs font-medium text-ink-muted transition-colors hover:text-accent"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </form>

      {showEmojiPicker && (
        <button
          type="button"
          aria-label="Đóng emoji"
          className="fixed inset-0 z-40 cursor-default bg-transparent"
          onClick={() => setShowEmojiPicker(false)}
        />
      )}
    </div>
  );
}
