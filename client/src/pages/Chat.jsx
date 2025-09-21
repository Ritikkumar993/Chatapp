import { useContext, useEffect, useState } from "react";
import { ChatContext } from "../context/ChatContext";
import { Container, Stack } from "react-bootstrap";
import UserChat from "../components/Chat/UserChats";
import { AuthContext } from "../context/AuthContext";
import PotentialChats from "../components/Chat/PotentialChats";
import ChatBox from "../components/Chat/ChatBox";

const Chat = () => {
  const { user } = useContext(AuthContext);
  const { userChats, isUserChatsLoading, updateCurrentChat, currentChat } = useContext(ChatContext);
  const [showSidebar, setShowSidebar] = useState(true);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      // On mobile, hide sidebar when a chat is selected
      if (window.innerWidth < 768 && currentChat) {
        setShowSidebar(false);
      } else if (window.innerWidth >= 768) {
        setShowSidebar(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Call once on mount

    return () => window.removeEventListener('resize', handleResize);
  }, [currentChat]);

  const isMobile = windowWidth < 768;

  const handleChatSelect = (chat) => {
    updateCurrentChat(chat);
    console.log("Selected Chat:", chat);
    
    // On mobile, hide sidebar when chat is selected
    if (isMobile) {
      setShowSidebar(false);
    }
  };

  const handleBackToChats = () => {
    setShowSidebar(true);
  };

  console.log(userChats);

  return (
    <Container fluid={isMobile} className="px-2">
      <PotentialChats />
      {userChats?.length < 1 ? null : (
        <Stack 
          direction={isMobile ? "vertical" : "horizontal"} 
          gap={isMobile ? 2 : 4} 
          className="align-items-start"
        >
          {/* Sidebar - Chat List */}
          {(showSidebar || !isMobile) && (
            <Stack 
              className={`message-box ${isMobile ? 'w-100' : 'flex-grow-0'} pe-3`} 
              gap={3}
              style={{
                display: isMobile && !showSidebar ? 'none' : 'flex'
              }}
            >
              {isUserChatsLoading && <p>Loading chats.....</p>}
              {userChats?.map((chat, index) => (
                <div 
                  key={index} 
                  onClick={() => handleChatSelect(chat)}
                >
                  <UserChat chat={chat} user={user} />
                </div>
              ))}
            </Stack>
          )}
          
          {/* Chat Box */}
          {(!isMobile || !showSidebar) && (
            <div className={isMobile ? 'w-100' : 'flex-grow-1'}>
              <ChatBox onBackToChats={handleBackToChats} isMobile={isMobile} />
            </div>
          )}
        </Stack>
      )}
    </Container>
  );
};

export default Chat;
