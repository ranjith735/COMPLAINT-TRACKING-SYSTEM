import { createSlice } from '@reduxjs/toolkit';
import { DEPARTMENTS, CATEGORIES, BRANCHES, SLA_DEFAULTS, ESCALATION_DEFAULTS } from '../../utils/constants';

const initialState = {
  departments: DEPARTMENTS.map((name, i) => ({ id: `DEPT-${i + 1}`, name, status: 'Active', headCount: Math.floor(Math.random() * 20) + 5 })),
  categories: Object.entries(CATEGORIES).map(([name, subs], i) => ({ id: `CAT-${i + 1}`, name, subcategories: subs, status: 'Active' })),
  branches: BRANCHES.map((name, i) => ({ id: `BR-${i + 1}`, name, status: 'Active', address: `${name} Office Address`, phone: `91-${String(9876543200 + i)}` })),
  slaRules: Object.entries(SLA_DEFAULTS).map(([priority, hours], i) => ({ id: `SLA-${i + 1}`, priority, responseHours: Math.floor(hours / 4), resolutionHours: hours, status: 'Active' })),
  escalationRules: ESCALATION_DEFAULTS.map((rule, i) => ({ id: `ESC-${i + 1}`, ...rule, status: 'Active' })),
  auditLogs: generateMockAuditLogs(),
  loading: false,
};

function generateMockAuditLogs() {
  const now = Date.now();
  const hour = 3600000;
  return [
    { id: 'AL-001', action: 'LOGIN', user: 'Rajesh Kumar', role: 'Admin', details: 'Successfully logged in', ipAddress: '192.168.1.105', browser: 'Chrome 127', timestamp: new Date(now - 0.5 * hour).toISOString() },
    { id: 'AL-002', action: 'TICKET_UPDATE', user: 'Vikram Singh', role: 'Engineer', details: 'Updated status of TKT-2026-000001 to In Progress', ipAddress: '192.168.1.112', browser: 'Firefox 129', timestamp: new Date(now - 1 * hour).toISOString() },
    { id: 'AL-003', action: 'TICKET_ASSIGN', user: 'Sneha Reddy', role: 'Team Lead', details: 'Assigned TKT-2026-000003 to Vikram Singh', ipAddress: '10.0.0.45', browser: 'Chrome 127', timestamp: new Date(now - 2 * hour).toISOString() },
    { id: 'AL-004', action: 'STATUS_CHANGE', user: 'System', role: 'System', details: 'TKT-2026-000002 escalated due to SLA breach', ipAddress: '10.0.0.1', browser: 'System', timestamp: new Date(now - 3 * hour).toISOString() },
    { id: 'AL-005', action: 'USER_CREATE', user: 'Rajesh Kumar', role: 'Admin', details: 'Created new user account for Pooja Nair', ipAddress: '192.168.1.105', browser: 'Chrome 127', timestamp: new Date(now - 5 * hour).toISOString() },
    { id: 'AL-006', action: 'TICKET_CREATE', user: 'Priya Sharma', role: 'Customer', details: 'Created complaint TKT-2026-000001', ipAddress: '203.192.100.50', browser: 'Safari 18', timestamp: new Date(now - 6 * hour).toISOString() },
    { id: 'AL-007', action: 'SETTINGS_UPDATE', user: 'Rajesh Kumar', role: 'Admin', details: 'Updated SLA rule for Critical priority from 4h to 3h', ipAddress: '192.168.1.105', browser: 'Chrome 127', timestamp: new Date(now - 8 * hour).toISOString() },
    { id: 'AL-008', action: 'LOGOUT', user: 'Amit Patel', role: 'Support Executive', details: 'Session ended', ipAddress: '192.168.1.120', browser: 'Edge 127', timestamp: new Date(now - 10 * hour).toISOString() },
    { id: 'AL-009', action: 'TICKET_DELETE', user: 'Rajesh Kumar', role: 'Admin', details: 'Deleted duplicate ticket TKT-2026-000099', ipAddress: '192.168.1.105', browser: 'Chrome 127', timestamp: new Date(now - 24 * hour).toISOString() },
    { id: 'AL-010', action: 'LOGIN', user: 'Ananya Desai', role: 'Manager', details: 'Successfully logged in', ipAddress: '192.168.1.108', browser: 'Chrome 127', timestamp: new Date(now - 0.25 * hour).toISOString() },
  ];
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // Departments
    addDepartment(state, action) {
      state.departments.push({ id: `DEPT-${Date.now()}`, ...action.payload, status: 'Active' });
    },
    updateDepartment(state, action) {
      const idx = state.departments.findIndex(d => d.id === action.payload.id);
      if (idx !== -1) state.departments[idx] = { ...state.departments[idx], ...action.payload };
    },
    deleteDepartment(state, action) {
      state.departments = state.departments.filter(d => d.id !== action.payload);
    },
    // Categories
    addCategory(state, action) {
      state.categories.push({ id: `CAT-${Date.now()}`, ...action.payload, status: 'Active' });
    },
    updateCategory(state, action) {
      const idx = state.categories.findIndex(c => c.id === action.payload.id);
      if (idx !== -1) state.categories[idx] = { ...state.categories[idx], ...action.payload };
    },
    deleteCategory(state, action) {
      state.categories = state.categories.filter(c => c.id !== action.payload);
    },
    // Branches
    addBranch(state, action) {
      state.branches.push({ id: `BR-${Date.now()}`, ...action.payload, status: 'Active' });
    },
    updateBranch(state, action) {
      const idx = state.branches.findIndex(b => b.id === action.payload.id);
      if (idx !== -1) state.branches[idx] = { ...state.branches[idx], ...action.payload };
    },
    deleteBranch(state, action) {
      state.branches = state.branches.filter(b => b.id !== action.payload);
    },
    // SLA Rules
    updateSLARule(state, action) {
      const idx = state.slaRules.findIndex(s => s.id === action.payload.id);
      if (idx !== -1) state.slaRules[idx] = { ...state.slaRules[idx], ...action.payload };
    },
    // Escalation Rules
    updateEscalationRule(state, action) {
      const idx = state.escalationRules.findIndex(e => e.id === action.payload.id);
      if (idx !== -1) state.escalationRules[idx] = { ...state.escalationRules[idx], ...action.payload };
    },
    addEscalationRule(state, action) {
      state.escalationRules.push({ id: `ESC-${Date.now()}`, ...action.payload, status: 'Active' });
    },
    // Audit logs
    addAuditLog(state, action) {
      state.auditLogs.unshift({ id: `AL-${Date.now()}`, ...action.payload, timestamp: new Date().toISOString() });
    },
    setLoading(state, action) { state.loading = action.payload; },
  },
});

export const {
  addDepartment, updateDepartment, deleteDepartment,
  addCategory, updateCategory, deleteCategory,
  addBranch, updateBranch, deleteBranch,
  updateSLARule, updateEscalationRule, addEscalationRule,
  addAuditLog, setLoading: setSettingsLoading,
} = settingsSlice.actions;

export default settingsSlice.reducer;
