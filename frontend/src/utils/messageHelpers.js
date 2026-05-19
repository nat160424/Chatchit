/** Thời gian tối đa được phép xóa tin nhắn sau khi gửi (10 phút) */
export const MESSAGE_DELETE_WINDOW_MS = 10 * 60 * 1000;

export function getMessageTimestampMs(message) {
  if (!message) return null;
  if (message.created_at) {
    const t = new Date(message.created_at).getTime();
    return Number.isNaN(t) ? null : t;
  }
  if (message.timestamp != null) {
    return Number(message.timestamp) * 1000;
  }
  return null;
}

export function canDeleteMessage(message) {
  const sentAt = getMessageTimestampMs(message);
  if (sentAt == null) return false;
  return Date.now() - sentAt <= MESSAGE_DELETE_WINDOW_MS;
}

export function getDeleteTimeRemainingMs(message) {
  const sentAt = getMessageTimestampMs(message);
  if (sentAt == null) return 0;
  return Math.max(0, MESSAGE_DELETE_WINDOW_MS - (Date.now() - sentAt));
}
