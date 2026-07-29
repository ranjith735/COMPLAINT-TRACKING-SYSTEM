import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Card, Typography, TextField, IconButton, Avatar, List, ListItemButton,
  ListItemAvatar, ListItemText, Badge, Chip, InputAdornment, Divider, useTheme,
} from '@mui/material';
import { Send, AttachFile, Search, FiberManualRecord } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { setActiveConversation, addMessage } from '../../store/slices/chatSlice';
import { formatTimeOnly, formatRelativeTime, getInitials } from '../../utils/formatters';

export default function ChatPage() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const isDark = theme.palette.mode === 'dark';
  const user = useSelector(state => state.auth.user);
  const { conversations, activeConversation, typingUsers } = useSelector(state => state.chat);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const messagesEndRef = useRef(null);

  const convoList = Object.values(conversations).filter(c =>
    !search || c.customerName.toLowerCase().includes(search.toLowerCase()) || c.ticketId.toLowerCase().includes(search.toLowerCase())
  );

  const activeConvo = activeConversation ? conversations[activeConversation] : null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConvo?.messages?.length]);

  const handleSend = () => {
    if (!message.trim() || !activeConversation) return;
    dispatch(addMessage({
      conversationId: activeConversation,
      message: { sender: user?.name || 'Agent', senderRole: 'agent', text: message },
    }));
    setMessage('');
    // Simulate customer auto-reply after 2s
    setTimeout(() => {
      dispatch(addMessage({
        conversationId: activeConversation,
        message: {
          sender: activeConvo?.customerName || 'Customer',
          senderRole: 'customer',
          text: 'Thank you for your response. I will check and get back to you.',
        },
      }));
    }, 3000);
  };

  return (
    <Box sx={{ p: { xs: 1, md: 2 }, height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column' }}>
      <PageHeader title="Chat Support" subtitle="Real-time customer support conversations" breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Chat' }]} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ flex: 1, overflow: 'hidden' }}>
        <Card sx={{ display: 'flex', height: 'calc(100vh - 180px)', overflow: 'hidden' }}>
          {/* Conversations List */}
          <Box sx={{ width: 320, borderRight: `1px solid ${theme.palette.divider}`, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            <Box sx={{ p: 1.5 }}>
              <TextField fullWidth size="small" placeholder="Search conversations..." value={search} onChange={(e) => setSearch(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 16 }} /></InputAdornment>
                  }
                }} />
            </Box>
            <List sx={{ flex: 1, overflow: 'auto', p: 0 }}>
              {convoList.map(convo => (
                <ListItemButton key={convo.id} selected={activeConversation === convo.id}
                  onClick={() => dispatch(setActiveConversation(convo.id))}
                  sx={{ py: 1.5, px: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
                  <ListItemAvatar sx={{ minWidth: 44 }}>
                    <Badge badgeContent={convo.unread} color="error" overlap="circular" sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: 16, height: 16 } }}>
                      <Avatar sx={{ width: 36, height: 36, bgcolor: '#6366f1', fontSize: '0.8rem' }}>{getInitials(convo.customerName)}</Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={<Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" sx={{ fontWeight: convo.unread ? 700 : 500, fontSize: '0.82rem' }}>{convo.customerName}</Typography>
                      <Typography variant="caption" color="text.disabled" sx={{ fontSize: '0.6rem' }}>{formatRelativeTime(convo.lastMessageTime)}</Typography>
                    </Box>}
                    secondary={<Box>
                      <Typography variant="caption" color="primary.main" sx={{ fontSize: '0.68rem', fontWeight: 600 }}>{convo.ticketId}</Typography>
                      <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', fontSize: '0.72rem' }}>{convo.lastMessage}</Typography>
                    </Box>}
                  />
                </ListItemButton>
              ))}
            </List>
          </Box>

          {/* Chat Area */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {activeConvo ? (
              <>
                {/* Chat Header */}
                <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}`, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar sx={{ width: 36, height: 36, bgcolor: '#6366f1', fontSize: '0.8rem' }}>{getInitials(activeConvo.customerName)}</Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{activeConvo.customerName}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <FiberManualRecord sx={{ fontSize: 8, color: '#10b981' }} />
                      <Typography variant="caption" color="text.secondary">Online • {activeConvo.ticketId}</Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Messages */}
                <Box sx={{ flex: 1, overflow: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {activeConvo.messages.map(msg => {
                    const isAgent = msg.senderRole === 'agent';
                    return (
                      <Box key={msg.id} sx={{ display: 'flex', justifyContent: isAgent ? 'flex-end' : 'flex-start' }}>
                        <Box sx={{
                          maxWidth: '70%', p: 1.5, borderRadius: isAgent ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                          bgcolor: isAgent ? 'primary.main' : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'),
                          color: isAgent ? '#fff' : 'text.primary',
                        }}>
                          <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.68rem', opacity: 0.8, display: 'block', mb: 0.3 }}>{msg.sender}</Typography>
                          <Typography variant="body2" sx={{ fontSize: '0.82rem', lineHeight: 1.5 }}>{msg.text}</Typography>
                          <Typography variant="caption" sx={{ fontSize: '0.6rem', opacity: 0.6, display: 'block', textAlign: 'right', mt: 0.3 }}>
                            {formatTimeOnly(msg.timestamp)} {msg.read && isAgent ? '✓✓' : ''}
                          </Typography>
                        </Box>
                      </Box>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </Box>

                {/* Input */}
                <Box sx={{ p: 2, borderTop: `1px solid ${theme.palette.divider}`, display: 'flex', gap: 1 }}>
                  <IconButton size="small"><AttachFile sx={{ fontSize: 18 }} /></IconButton>
                  <TextField fullWidth size="small" placeholder="Type a message..." value={message} onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '20px' } }} />
                  <IconButton onClick={handleSend} disabled={!message.trim()} color="primary"><Send sx={{ fontSize: 20 }} /></IconButton>
                </Box>
              </>
            ) : (
              <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 1, opacity: 0.5 }}>
                <Typography variant="h3">💬</Typography>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Select a Conversation</Typography>
                <Typography variant="body2" color="text.secondary">Choose a conversation from the left to start chatting</Typography>
              </Box>
            )}
          </Box>
        </Card>
      </motion.div>
    </Box>
  );
}
