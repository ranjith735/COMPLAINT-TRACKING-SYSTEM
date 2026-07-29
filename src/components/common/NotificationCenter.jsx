import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Drawer, Box, Typography, IconButton, List, ListItemButton, ListItemText,
  ListItemAvatar, Avatar, Chip, Divider, Button, useTheme,
} from '@mui/material';
import {
  Close, ConfirmationNumber, Warning, TrendingUp, Assignment, Update,
  CheckCircle, NotificationsOff, DoneAll,
} from '@mui/icons-material';
import { closePanel, markAsRead, markAllAsRead } from '../../store/slices/notificationSlice';
import { formatRelativeTime } from '../../utils/formatters';

const typeConfig = {
  ticket_created: { icon: <ConfirmationNumber sx={{ fontSize: 18 }} />, color: '#6366f1' },
  sla_warning: { icon: <Warning sx={{ fontSize: 18 }} />, color: '#f59e0b' },
  ticket_escalated: { icon: <TrendingUp sx={{ fontSize: 18 }} />, color: '#ef4444' },
  ticket_assigned: { icon: <Assignment sx={{ fontSize: 18 }} />, color: '#8b5cf6' },
  ticket_updated: { icon: <Update sx={{ fontSize: 18 }} />, color: '#3b82f6' },
  ticket_closed: { icon: <CheckCircle sx={{ fontSize: 18 }} />, color: '#10b981' },
};

export default function NotificationCenter() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, panelOpen, unreadCount } = useSelector(state => state.notifications);

  const handleClick = (notification) => {
    dispatch(markAsRead(notification.id));
    if (notification.link) navigate(notification.link);
    dispatch(closePanel());
  };

  return (
    <Drawer
      anchor="right"
      open={panelOpen}
      onClose={() => dispatch(closePanel())}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 380 },
          bgcolor: 'background.paper',
          backgroundImage: 'none',
        }
      }}
    >
      {/* Header */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1, borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Typography variant="h6" sx={{ fontWeight: 700, flex: 1 }}>Notifications</Typography>
        {unreadCount > 0 && (
          <Chip label={`${unreadCount} new`} size="small" color="error" sx={{ height: 24, fontSize: '0.7rem' }} />
        )}
        <Button
          size="small"
          startIcon={<DoneAll sx={{ fontSize: 16 }} />}
          onClick={() => dispatch(markAllAsRead())}
          sx={{ fontSize: '0.72rem', textTransform: 'none' }}
        >
          Mark all read
        </Button>
        <IconButton size="small" onClick={() => dispatch(closePanel())}>
          <Close sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>

      {/* Notifications List */}
      <List sx={{ flex: 1, overflow: 'auto', p: 0 }}>
        {items.length === 0 ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <NotificationsOff sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
            <Typography variant="body2" color="text.secondary">No notifications</Typography>
          </Box>
        ) : (
          items.map(notification => {
            const config = typeConfig[notification.type] || typeConfig.ticket_updated;
            return (
              <React.Fragment key={notification.id}>
                <ListItemButton
                  onClick={() => handleClick(notification)}
                  sx={{
                    px: 2, py: 1.5,
                    bgcolor: notification.read ? 'transparent' : (theme.palette.mode === 'dark' ? 'rgba(99,102,241,0.06)' : 'rgba(99,102,241,0.04)'),
                    '&:hover': { bgcolor: 'action.hover' },
                  }}
                >
                  <ListItemAvatar sx={{ minWidth: 42 }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: `${config.color}20`, color: config.color }}>
                      {config.icon}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: notification.read ? 400 : 600, flex: 1, fontSize: '0.82rem' }}>
                          {notification.title}
                        </Typography>
                        {!notification.read && (
                          <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'primary.main', flexShrink: 0 }} />
                        )}
                      </Box>
                    }
                    secondary={
                      <>
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 0.25, lineHeight: 1.4 }}>
                          {notification.message}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.68rem', mt: 0.5, display: 'block' }}>
                          {formatRelativeTime(notification.timestamp)}
                        </Typography>
                      </>
                    }
                  />
                </ListItemButton>
                <Divider />
              </React.Fragment>
            );
          })
        )}
      </List>
    </Drawer>
  );
}
