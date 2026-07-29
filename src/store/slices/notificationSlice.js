import { createSlice } from '@reduxjs/toolkit';

const generateMockNotifications = () => {
  const now = Date.now();
  const hour = 3600000;
  return [
    { id: 'N-001', type: 'ticket_created', title: 'New Complaint', message: 'TKT-2026-000012 - Database connection pool exhaustion reported by Aditya Saxena', read: false, timestamp: new Date(now - 0.5 * hour).toISOString(), link: '/complaints/TKT-2026-000012' },
    { id: 'N-002', type: 'sla_warning', title: 'SLA Warning', message: 'TKT-2026-000012 has less than 25% SLA time remaining', read: false, timestamp: new Date(now - 1 * hour).toISOString(), link: '/complaints/TKT-2026-000012' },
    { id: 'N-003', type: 'ticket_escalated', title: 'Ticket Escalated', message: 'TKT-2026-000002 escalated to Manager due to SLA breach', read: false, timestamp: new Date(now - 1.5 * hour).toISOString(), link: '/complaints/TKT-2026-000002' },
    { id: 'N-004', type: 'ticket_assigned', title: 'Ticket Assigned', message: 'TKT-2026-000001 assigned to you by Sneha Reddy', read: true, timestamp: new Date(now - 3 * hour).toISOString(), link: '/complaints/TKT-2026-000001' },
    { id: 'N-005', type: 'ticket_updated', title: 'New Comment', message: 'Priya Sharma replied on TKT-2026-000001', read: true, timestamp: new Date(now - 2 * hour).toISOString(), link: '/complaints/TKT-2026-000001' },
    { id: 'N-006', type: 'ticket_closed', title: 'Ticket Closed', message: 'TKT-2026-000009 has been closed after customer feedback', read: true, timestamp: new Date(now - 48 * hour).toISOString(), link: '/complaints/TKT-2026-000009' },
    { id: 'N-007', type: 'sla_warning', title: 'SLA Warning', message: 'TKT-2026-000006 approaching SLA deadline - Critical priority', read: false, timestamp: new Date(now - 0.25 * hour).toISOString(), link: '/complaints/TKT-2026-000006' },
    { id: 'N-008', type: 'ticket_created', title: 'New Complaint', message: 'TKT-2026-000011 - Printer issue reported by Lakshmi Menon', read: false, timestamp: new Date(now - 4 * hour).toISOString(), link: '/complaints/TKT-2026-000011' },
  ];
};

const initialState = {
  items: generateMockNotifications(),
  unreadCount: 0,
  panelOpen: false,
};

// Calculate initial unread
initialState.unreadCount = initialState.items.filter(n => !n.read).length;

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification(state, action) {
      const notification = {
        id: `N-${Date.now()}`,
        ...action.payload,
        read: false,
        timestamp: new Date().toISOString(),
      };
      state.items.unshift(notification);
      state.unreadCount += 1;
    },
    markAsRead(state, action) {
      const n = state.items.find(n => n.id === action.payload);
      if (n && !n.read) {
        n.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead(state) {
      state.items.forEach(n => { n.read = true; });
      state.unreadCount = 0;
    },
    removeNotification(state, action) {
      const n = state.items.find(n => n.id === action.payload);
      if (n && !n.read) state.unreadCount = Math.max(0, state.unreadCount - 1);
      state.items = state.items.filter(n => n.id !== action.payload);
    },
    togglePanel(state) {
      state.panelOpen = !state.panelOpen;
    },
    closePanel(state) {
      state.panelOpen = false;
    },
  },
});

export const { addNotification, markAsRead, markAllAsRead, removeNotification, togglePanel, closePanel } = notificationSlice.actions;
export default notificationSlice.reducer;
