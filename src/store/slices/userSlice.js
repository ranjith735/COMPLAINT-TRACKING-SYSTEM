import { createSlice } from '@reduxjs/toolkit';
import { ROLES, DEPARTMENTS, BRANCHES } from '../../utils/constants';

const mockUsers = [
  { id: 'USR-001', name: 'Rajesh Kumar', email: 'admin@ctms.com', phone: '9876543210', role: ROLES.ADMIN, department: 'Administration', branch: 'Head Office - Mumbai', status: 'Active', createdDate: '2025-01-15T10:00:00Z' },
  { id: 'USR-002', name: 'Ananya Desai', email: 'ananya@ctms.com', phone: '9876543211', role: ROLES.MANAGER, department: 'Operations', branch: 'Head Office - Mumbai', status: 'Active', createdDate: '2025-02-20T10:00:00Z' },
  { id: 'USR-003', name: 'Amit Patel', email: 'amit@ctms.com', phone: '9876543212', role: ROLES.SUPPORT_EXECUTIVE, department: 'Customer Care', branch: 'Head Office - Mumbai', status: 'Active', createdDate: '2025-03-10T10:00:00Z' },
  { id: 'USR-004', name: 'Sneha Reddy', email: 'sneha@ctms.com', phone: '9876543213', role: ROLES.TEAM_LEAD, department: 'Technical Support', branch: 'Branch - Bangalore', status: 'Active', createdDate: '2025-04-05T10:00:00Z' },
  { id: 'USR-005', name: 'Vikram Singh', email: 'vikram@ctms.com', phone: '9876543214', role: ROLES.ENGINEER, department: 'IT', branch: 'Branch - Delhi', status: 'Active', createdDate: '2025-05-12T10:00:00Z' },
  { id: 'USR-006', name: 'Pooja Nair', email: 'pooja@ctms.com', phone: '9876543215', role: ROLES.SUPPORT_EXECUTIVE, department: 'Billing', branch: 'Branch - Chennai', status: 'Active', createdDate: '2025-06-18T10:00:00Z' },
  { id: 'USR-007', name: 'Karan Malhotra', email: 'karan@ctms.com', phone: '9876543216', role: ROLES.ENGINEER, department: 'Infrastructure', branch: 'Branch - Hyderabad', status: 'Active', createdDate: '2025-07-22T10:00:00Z' },
  { id: 'USR-008', name: 'Divya Sharma', email: 'divya@ctms.com', phone: '9876543217', role: ROLES.SUPPORT_EXECUTIVE, department: 'Customer Care', branch: 'Branch - Pune', status: 'Inactive', createdDate: '2025-08-30T10:00:00Z' },
  { id: 'USR-009', name: 'Rohan Kapoor', email: 'rohan@ctms.com', phone: '9876543218', role: ROLES.TEAM_LEAD, department: 'Finance', branch: 'Branch - Kolkata', status: 'Active', createdDate: '2025-09-15T10:00:00Z' },
  { id: 'USR-010', name: 'Priya Sharma', email: 'priya@customer.com', phone: '9876543220', role: ROLES.CUSTOMER, department: null, branch: null, status: 'Active', createdDate: '2026-01-10T10:00:00Z' },
  { id: 'USR-011', name: 'Rahul Verma', email: 'rahul.verma@email.com', phone: '9876543221', role: ROLES.CUSTOMER, department: null, branch: null, status: 'Active', createdDate: '2026-02-15T10:00:00Z' },
  { id: 'USR-012', name: 'Meera Nair', email: 'meera.nair@techcorp.in', phone: '9876543222', role: ROLES.CUSTOMER, department: null, branch: null, status: 'Active', createdDate: '2026-03-20T10:00:00Z' },
];

const getInitialUsers = () => {
  try {
    const stored = localStorage.getItem('ctms-registered-users');
    const registered = stored ? JSON.parse(stored) : [];
    // Remove password field for Redux state representation
    const sanitizedRegistered = registered.map(({ password, ...user }) => user);
    return [...mockUsers, ...sanitizedRegistered];
  } catch (e) {
    return mockUsers;
  }
};

const initialState = {
  items: getInitialUsers(),
  selectedUser: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action) { state.items = action.payload; },
    addUser(state, action) {
      const newUser = {
        ...action.payload,
        id: `USR-${String(state.items.length + 1).padStart(3, '0')}`,
        status: 'Active',
        createdDate: new Date().toISOString(),
      };
      state.items.push(newUser);
    },
    updateUser(state, action) {
      const index = state.items.findIndex(u => u.id === action.payload.id);
      if (index !== -1) state.items[index] = { ...state.items[index], ...action.payload };
    },
    deleteUser(state, action) {
      state.items = state.items.filter(u => u.id !== action.payload);
    },
    selectUser(state, action) {
      state.selectedUser = state.items.find(u => u.id === action.payload) || null;
    },
    setLoading(state, action) { state.loading = action.payload; },
  },
});

export const { setUsers, addUser, updateUser, deleteUser, selectUser, setLoading: setUserLoading } = userSlice.actions;

export const selectStaffUsers = (state) => state.users.items.filter(u => u.role !== ROLES.CUSTOMER);
export const selectCustomerUsers = (state) => state.users.items.filter(u => u.role === ROLES.CUSTOMER);
export const selectUsersByDepartment = (dept) => (state) => state.users.items.filter(u => u.department === dept);

export default userSlice.reducer;
