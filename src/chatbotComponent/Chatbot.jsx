import React, { useState, useRef, useCallback } from 'react';
import { Button, Paper, Box, Typography, useTheme, useMediaQuery, Link } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';
import useApiService from 'src/services/api_services';
import Iconify from '../components/iconify';



function Chatbot() {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you today?", isUser: false },
  ]);
  const [input, setInput] = useState("");
  const [show, setShow] = useState(true);
  const [zoomin, setZoomin] = useState(true)
  const [,setUsers] = useState({})
  const { getChatbot, downloadCertificatePDF } = useApiService();
  const messagesEndRef = useRef(null);
  const theme = useTheme();
  const hideOnSmallMedium = useMediaQuery(theme.breakpoints.between('xs', 'md', '(max-width: 1050px)'));

  const handleSend = async (data) => {
    if (input.trim()) {
      const newMessages = [
        ...messages,
        { text: input, isUser: true },
      ];
      setMessages(newMessages);
      setInput(""); // Clear the input field
      const chatbotResponse = await getChatbotDetail(data);
      setMessages([
        ...newMessages,
        { text: chatbotResponse, isUser: false },
      ]);
    }
    scrollToBottom();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  const getCertificate = useCallback(async (customerId) => {
    const response = await downloadCertificatePDF(customerId).finally(() => {
    });
    console.log(response); // Handle the response
  }, [downloadCertificatePDF])

  const getChatbotDetail = async (num) => {
    try {
      const response = await getChatbot(num);
      setUsers(response);
      if (response?.customer?.mobileNumber === num) {
        const user = response.customer;
        console.log('userdat', user);
        return (<div>
          <b>Name: </b> {user.name}<br />
          <b>Mobile Number: </b>{user.mobileNumber}<br />
          <b>AssigneeName: </b> {user.assigneeName}<br />
          <b>ClassType: </b>{user.classType}<br />
          <b>CourseName: </b>{user.courseName}<br />
          <b>BranchName: </b>{user.branchName}<br />
          <b>JoinDate: </b>{user.joinDate}<br />
          <b>completeDate: </b>{user.completeDate ? user.completeDate : "OnGoing"}<br />
          <b>PaymentStatus: </b>{user.paymentStatus ? user.paymentStatus : "not found"}<br />
          <b>Priority: </b>{user.priority ? user.priority : "not found"}<br />
          <b>Status: </b>{user.statusName}<br />
          <b>Open Customer: </b><a href={`/crm/customer/${user.cid}`}>Open Customer</a><br />
          <b>Download Cert: </b>  {user.statusCode === 'COMP' ? <Link style={{ cursor: 'pointer' }} onClick={() => getCertificate(user.cid)} > Download Certificate </Link> : 'Status is not completed yet.'}  <br />
        </div >
        ); // Return user name
      }
      return 'User not found';

    } catch (error) {
      console.error('Error fetching chatbot details:', error);
      return 'Error fetching details';
    }
  };


  return (

    <div>
      {/* Fixed position Chat Icon */}
      {show ? (
        <Box
          onClick={() => setShow(false)}
          sx={{
            position: 'fixed',
            right: '20px',
            bottom: '30px',
            backgroundColor: "#f79520",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            cursor: "pointer",
            height: '50px',
            width: '50px',
            boxShadow: 3,
          }}
        >
          <ChatIcon sx={{ color: "white" }} />
        </Box>
      ) : (
        <Box
          sx={{
            position: 'fixed',
            right: '20px',
            bottom: '30px',
            width: zoomin ? 400 : 500,
            height: zoomin ? 400 : 500,
            display: "flex",
            flexDirection: "column",
            borderRadius: "8px",
            backgroundColor: "#f5f5f5",
            boxShadow: 3,
            border: "1px solid #ccc",
            zIndex: 2,

          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#FF7A3D",
              padding: "8px",
              borderTopLeftRadius: "8px",
              borderTopRightRadius: "8px",
            }}
          >
            <Typography variant="h6" sx={{ color: "white" }}>Login360</Typography>
            <div style={{ display: 'flex' }}>
              {zoomin ?
                <Iconify
                  sx={{
                    color: "white",
                    cursor: "pointer",
                    marginRight: '10px',
                    display: hideOnSmallMedium ? 'none' : 'block',
                  }}
                  onClick={() => setZoomin(false)}
                  icon="eva:expand-outline" />
                :
                <Iconify sx={{
                  color: "white",
                  cursor: "pointer",
                  marginRight: '10px',
                  display: hideOnSmallMedium ? 'none' : 'block',
                }}
                  onClick={(prev) => setZoomin(true)}
                  icon="majesticons:arrows-collapse-full-line" />

              }
              <CloseIcon
                sx={{
                  color: "white",
                  cursor: "pointer",
                  '&:hover': { backgroundColor: "orange", borderRadius: "50%" },
                }}
                onClick={() => setShow(true)}
              />
            </div>
          </Box>

          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              padding: "5px",
              display: "flex",
              flexDirection: "column",
              gap: 0.5,

              '&::-webkit-scrollbar': {
                width: '6px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#f1f1f1',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#888',
                borderRadius: '5px',
                transition: 'background-color 0.3s',
              },
              '&::-webkit-scrollbar-thumb:hover': {
                backgroundColor: '#555',
              },
            }}
          >
            {messages.map((msg, index) => (
              <Paper
                key={index}
                sx={{
                  p: 2,
                  borderRadius: msg.isUser ? "20px 4px 25px 15px" : "4px 25px 25px 35px",
                  backgroundColor: msg.isUser ? "#FF7A3D" : "#FFE4D8",
                  alignSelf: msg.isUser ? "flex-end" : "flex-start",
                  maxWidth: "70%",
                  color: "white",
                  wordWrap: "break-word",
                  whiteSpace: "pre-wrap",
                }}
              >
                <Typography variant="body1" sx={{ fontSize: '13px', color: msg.isUser ? 'white' : 'black' }}>{msg.text}</Typography>
              </Paper>
            ))}
            <div ref={messagesEndRef} />
          </Box>

          <Box sx={{
            display: "flex",
            gap: 1,
            padding: "8px",
            backgroundColor: "#FFE4D8",
            borderBottomLeftRadius: "8px",
            borderBottomRightRadius: "8px",
          }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
              placeholder="Type a message (phone)"
              style={{
                flex: 1,
                padding: "10px",
                fontSize: "14px",
                border: "1px solid #ccc",
                borderRadius: "20px",
                outline: "none",
                boxSizing: "border-box",
                transition: "border-color 0.3s ease",
              }}
            />
            <Button
              onClick={() => handleSend(input)}
              sx={{
                backgroundColor: "white",
                color: "white",
                minWidth: `45px`,
                height: '45px',
                borderRadius: "50%",
                '&:hover': { backgroundColor: "white" },
              }}
            >
              <SendIcon sx={{ fontSize: '20px', color: 'orange' }} />
            </Button>
          </Box>
        </Box>
      )}
    </div>
  );
};

export default Chatbot;
