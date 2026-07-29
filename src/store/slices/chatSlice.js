import { createSlice } from '@reduxjs/toolkit';

const generateMockMessages = () => {
  const now = Date.now();
  const min = 60000;
  return {
    'CONV-001': {
      id: 'CONV-001',
      ticketId: 'TKT-2026-000001',
      customerName: 'Priya Sharma',
      customerEmail: 'priya@customer.com',
      lastMessage: 'It happens mostly during video calls, but sometimes when watching videos too.',
      lastMessageTime: new Date(now - 30 * min).toISOString(),
      unread: 1,
      messages: [
        { id: 'M-001', sender: 'Priya Sharma', senderRole: 'customer', text: 'Hi, I have raised a complaint about my laptop screen flickering. Can someone help?', timestamp: new Date(now - 120 * min).toISOString(), read: true },
        { id: 'M-002', sender: 'Vikram Singh', senderRole: 'agent', text: 'Hello Priya! I am Vikram from Technical Support. I have been assigned to your case. Could you describe when exactly the flickering occurs?', timestamp: new Date(now - 100 * min).toISOString(), read: true },
        { id: 'M-003', sender: 'Priya Sharma', senderRole: 'customer', text: 'It happens mostly during video calls, but sometimes when watching videos too. Regular browsing seems fine.', timestamp: new Date(now - 30 * min).toISOString(), read: false },
      ],
    },
    'CONV-002': {
      id: 'CONV-002',
      ticketId: 'TKT-2026-000002',
      customerName: 'Rahul Verma',
      customerEmail: 'rahul.verma@email.com',
      lastMessage: 'I need this resolved urgently. I was charged twice.',
      lastMessageTime: new Date(now - 60 * min).toISOString(),
      unread: 0,
      messages: [
        { id: 'M-004', sender: 'Rahul Verma', senderRole: 'customer', text: 'Hello, I was charged twice for my subscription. Please help.', timestamp: new Date(now - 180 * min).toISOString(), read: true },
        { id: 'M-005', sender: 'Amit Patel', senderRole: 'agent', text: 'Hi Rahul, I apologize for the inconvenience. Let me check your billing records immediately.', timestamp: new Date(now - 150 * min).toISOString(), read: true },
        { id: 'M-006', sender: 'Rahul Verma', senderRole: 'customer', text: 'I need this resolved urgently. I was charged twice.', timestamp: new Date(now - 60 * min).toISOString(), read: true },
      ],
    },
    'CONV-003': {
      id: 'CONV-003',
      ticketId: 'TKT-2026-000006',
      customerName: 'Deepak Gupta',
      customerEmail: 'deepak@company.co',
      lastMessage: 'Thank you for taking immediate action on this security issue.',
      lastMessageTime: new Date(now - 90 * min).toISOString(),
      unread: 0,
      messages: [
        { id: 'M-007', sender: 'Deepak Gupta', senderRole: 'customer', text: 'I noticed suspicious login attempts on my account. Is my data safe?', timestamp: new Date(now - 160 * min).toISOString(), read: true },
        { id: 'M-008', sender: 'Sneha Reddy', senderRole: 'agent', text: 'Hi Deepak, your data is safe. We have enabled additional security measures. Our team is investigating the IP addresses.', timestamp: new Date(now - 120 * min).toISOString(), read: true },
        { id: 'M-009', sender: 'Deepak Gupta', senderRole: 'customer', text: 'Thank you for taking immediate action on this security issue.', timestamp: new Date(now - 90 * min).toISOString(), read: true },
      ],
    },
  };
};

const initialState = {
  conversations: generateMockMessages(),
  activeConversation: null,
  typingUsers: {},
  loading: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setActiveConversation(state, action) {
      state.activeConversation = action.payload;
      if (action.payload && state.conversations[action.payload]) {
        state.conversations[action.payload].unread = 0;
        state.conversations[action.payload].messages.forEach(m => { m.read = true; });
      }
    },
    addMessage(state, action) {
      const { conversationId, message } = action.payload;
      if (state.conversations[conversationId]) {
        const newMsg = {
          id: `M-${Date.now()}`,
          ...message,
          timestamp: new Date().toISOString(),
          read: state.activeConversation === conversationId,
        };
        state.conversations[conversationId].messages.push(newMsg);
        state.conversations[conversationId].lastMessage = message.text;
        state.conversations[conversationId].lastMessageTime = newMsg.timestamp;
        if (state.activeConversation !== conversationId) {
          state.conversations[conversationId].unread += 1;
        }
      }
    },
    setTyping(state, action) {
      const { conversationId, user, isTyping } = action.payload;
      if (isTyping) {
        state.typingUsers[conversationId] = user;
      } else {
        delete state.typingUsers[conversationId];
      }
    },
  },
});

export const { setActiveConversation, addMessage, setTyping } = chatSlice.actions;
export default chatSlice.reducer;
