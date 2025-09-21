import { Stack } from "react-bootstrap";
import { useFetchRecipientUser } from "../../hooks/useFetchRecipient";
import { useChatData } from "../../hooks/useChatData";
import avatar from "../../assets/Avatar.svg";
import { ChatContext } from "../../context/ChatContext";
import { useContext } from "react";

const UserChat = ({ chat, user }) => {
  const { recipentUser } = useFetchRecipientUser(chat, user);
  const { onlineUsers } = useContext(ChatContext);
  const { latestMessage, unreadCount, formatDate, truncateText } = useChatData(chat, user);

  const isOnline = onlineUsers?.some((user) => user?.userId === recipentUser?._id);

  return (
    <Stack
      direction="horizontal"
      gap={3}
      className={`user-card align-items-center p-2 justify-content-between ${unreadCount > 0 ? 'unread-chat' : ''}`}
      role="button"
    >
      <div className="d-flex">
        <div className="me-2">
          <img src={avatar} height="35px" alt="Avatar" />
        </div>
        <div className="text-content">
          <div className={`name ${unreadCount > 0 ? 'unread-name' : ''}`}>{recipentUser?.name}</div>
          <div className={`text ${unreadCount > 0 ? 'unread-text' : ''}`}>{truncateText(latestMessage?.text)}</div>
        </div>
      </div>
      <div className="d-flex flex-column align-items-end">
        <div className={`date ${unreadCount > 0 ? 'unread-date' : ''}`}>{formatDate(latestMessage?.createdAt)}</div>
        {unreadCount > 0 && (
          <div className="this-user-notifications">{unreadCount}</div>
        )}
        <span className={isOnline ? "user-online" : ""}></span>
      </div>
    </Stack>
  );
};

export default UserChat;
