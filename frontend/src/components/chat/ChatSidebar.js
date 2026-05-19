import React, { useEffect, useState } from 'react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { userAPI } from '../../services/api';
import { TrashIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function ChatSidebar({ onClose }) {
  const {
    chats,
    currentChat,
    setCurrentChat,
    loadChats,
    notifications,
    deleteConversation,
    dispatch,
    CHAT_ACTIONS,
  } = useChat();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null);

  useEffect(() => {
    if (user) {
      loadChats();
    }
  }, [user, loadChats]);

  const handleSearch = async (term) => {
    setSearchTerm(term);
    if (term.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    try {
      const response = await userAPI.searchUser(term);
      const users = response.data.data || [];
      const filteredUsers = users.filter((u) => u.id !== user?.id);
      setSearchResults(filteredUsers);
    } catch (error) {
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleDeleteChat = async (e, chat) => {
    e.stopPropagation();

    if (!chat.conversation_id) {
      return;
    }

    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa cuộc trò chuyện với ${chat.username}? Hành động này không thể hoàn tác.`
    );
    if (!confirmed) return;

    setDeletingUserId(chat.user_id);
    const result = await deleteConversation(chat.conversation_id);

    if (result.success) {
      dispatch({
        type: CHAT_ACTIONS.SET_CHATS,
        payload: chats.filter((c) => c.conversation_id !== chat.conversation_id),
      });

      if (currentChat?.conversation_id === chat.conversation_id) {
        setCurrentChat(null);
      }
    } else {
      alert('Không thể xóa cuộc trò chuyện: ' + result.error);
    }
    setDeletingUserId(null);
  };

  const handleUserSelect = (selectedUser) => {
    const existingChat = chats.find((chat) => chat.user_id === selectedUser.id);
    if (existingChat) {
      setCurrentChat(existingChat);
      setSearchTerm('');
      setSearchResults([]);
      return;
    }

    const newChat = {
      user_id: selectedUser.id,
      username: selectedUser.username,
      conversation_id: null,
      last_message: '',
      last_message_timestamp: 0,
      updated_at: new Date().toISOString(),
    };

    setDeletingUserId(null);

    dispatch({
      type: CHAT_ACTIONS.SET_CHATS,
      payload: [newChat, ...chats],
    });
    setCurrentChat(newChat);
    setSearchTerm('');
    setSearchResults([]);
  };

  const getNotificationCount = (chatUserId) => {
    return notifications.filter((n) => n.senderID === chatUserId).length;
  };

  return (
    <div className="sidebar-shell">
      <div className="shrink-0 border-b border-line px-3 py-4 md:px-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-ink md:text-lg">Tin nhắn</h2>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl p-2 text-ink-muted transition-colors hover:bg-row-hover hover:text-ink md:hidden"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>
        <input
          type="text"
          placeholder="Tìm kiếm người dùng..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="input-primary text-sm"
        />
      </div>

      {searchTerm && (
        <div className="max-h-60 shrink-0 overflow-y-auto border-b border-line bg-chat/30">
          {isSearching ? (
            <div className="p-4 text-center text-sm text-ink-muted">Đang tìm kiếm...</div>
          ) : searchResults.length > 0 ? (
            searchResults.map((u) => (
              <div
                key={u.id}
                role="button"
                tabIndex={0}
                onClick={() => handleUserSelect(u)}
                onKeyDown={(e) => e.key === 'Enter' && handleUserSelect(u)}
                className={onClose ? 'group mobile-list-item' : 'group list-item'}
              >
                <div className="icon-container icon-accent transition-transform duration-200 group-hover:scale-[1.02]">
                  <span className="text-sm font-semibold">{u.username?.charAt(0)?.toUpperCase() || 'U'}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{u.username}</p>
                  <p className="text-xs text-ink-muted">Nhấn để bắt đầu trò chuyện</p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-sm text-ink-muted">Không tìm thấy người dùng</div>
          )}
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="p-6 text-center text-sm text-ink-muted">
            <p>Chưa có cuộc trò chuyện nào</p>
            <p className="mt-2 text-xs leading-relaxed">Tìm kiếm người dùng để bắt đầu</p>
          </div>
        ) : (
          chats.map((chat) => {
            const notificationCount = getNotificationCount(chat.user_id);
            const isDeleting = deletingUserId === chat.user_id;
            const isActive = currentChat?.user_id === chat.user_id;

            return (
              <div
                key={chat.user_id}
                role="button"
                tabIndex={0}
                onClick={() => !isDeleting && setCurrentChat(chat)}
                onKeyDown={(e) => e.key === 'Enter' && !isDeleting && setCurrentChat(chat)}
                className={`group ${onClose ? 'mobile-list-item' : 'list-item'} ${
                  isActive ? 'bg-row-active ring-1 ring-inset ring-accent/15' : ''
                } ${isDeleting ? 'cursor-not-allowed opacity-50' : ''}`}
              >
                <div className="icon-container icon-coral transition-transform duration-200 group-hover:scale-[1.02]">
                  <span className="text-sm font-semibold">{chat.username?.charAt(0)?.toUpperCase() || 'U'}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-ink">
                      {chat.username || `Người dùng ${chat.user_id.slice(0, 8)}`}
                    </p>
                    <div className="flex shrink-0 items-center gap-2">
                      {notificationCount > 0 && <div className="badge">{notificationCount}</div>}
                      {chat.conversation_id && (
                        <button
                          type="button"
                          onClick={(e) => handleDeleteChat(e, chat)}
                          disabled={isDeleting}
                          className="rounded-lg p-1.5 text-ink-muted opacity-0 transition-all duration-200 hover:bg-danger/10 hover:text-danger group-hover:opacity-100"
                          title="Xóa cuộc trò chuyện"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 truncate text-sm text-ink-muted">
                    {isDeleting ? 'Đang xóa...' : chat.last_message || 'Chưa có tin nhắn'}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
