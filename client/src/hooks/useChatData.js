import { useContext, useEffect, useState } from "react";
import { baseUrl, getRequest } from "../utils/services";
import { ChatContext } from "../context/ChatContext";
import moment from "moment";

export const useChatData = (chat, user) => {
  const { readChats, currentChat, messages, newMessage } = useContext(ChatContext);
  const [latestMessage, setLatestMessage] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getChatData = async () => {
      if (!chat?._id) return;

      setIsLoading(true);

      try {
        // Get messages for this chat
        const response = await getRequest(`${baseUrl}/messages/${chat._id}`);

        if (response.error) {
          console.log("Error fetching chat messages:", response.message);
          return;
        }

        if (response && response.length > 0) {
          // Get the latest message
          const latest = response[response.length - 1];
          setLatestMessage(latest);

          // Check if this chat has been read or is currently open
          const isChatRead = readChats.has(chat._id) || currentChat?._id === chat._id;

          if (isChatRead) {
            // If chat is read or currently open, no unread count
            setUnreadCount(0);
          } else {
            // Get stored last read timestamp for this chat
            const storedTimestamp = localStorage.getItem(`lastRead_${chat._id}`);

            if (storedTimestamp) {
              // Count messages from other users that arrived after last read time
              const lastRead = moment(storedTimestamp);
              const unreadMessages = response.filter(
                (msg) => msg.senderId !== user?._id &&
                  moment(msg.createdAt).isAfter(lastRead)
              );
              setUnreadCount(unreadMessages.length);
            } else {
              // If no read timestamp exists, show only recent messages (last 24 hours)
              const recentMessages = response.filter(
                (msg) => msg.senderId !== user?._id &&
                  moment(msg.createdAt).isAfter(moment().subtract(24, 'hours'))
              );
              setUnreadCount(recentMessages.length);
            }
          }
        } else {
          setLatestMessage(null);
          setUnreadCount(0);
        }
      } catch (error) {
        console.log("Error in getChatData:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getChatData();
  }, [chat?._id, user?._id, readChats, currentChat?._id]);

  // Listen for real-time message updates
  useEffect(() => {
    if (newMessage && newMessage.chatId === chat?._id) {
      // Update latest message when new message arrives for this chat
      setLatestMessage(newMessage);

      // Update unread count if this chat is not currently open and message is from someone else
      if (currentChat?._id !== chat._id && newMessage.senderId !== user?._id) {
        setUnreadCount(prev => prev + 1);
      }
    }
  }, [newMessage, chat?._id, currentChat?._id, user?._id]);

  const formatDate = (date) => {
    if (!date) return "";

    const messageDate = moment(date);
    const now = moment();

    if (messageDate.isSame(now, 'day')) {
      return messageDate.format('HH:mm');
    } else if (messageDate.isSame(now.subtract(1, 'day'), 'day')) {
      return 'Yesterday';
    } else if (messageDate.isAfter(now.subtract(7, 'days'))) {
      return messageDate.format('ddd');
    } else {
      return messageDate.format('DD/MM/YY');
    }
  };

  const truncateText = (text, maxLength = 30) => {
    if (!text) return "No messages yet";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return {
    latestMessage,
    unreadCount,
    isLoading,
    formatDate,
    truncateText
  };
};