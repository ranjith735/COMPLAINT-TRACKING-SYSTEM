import { createSlice } from '@reduxjs/toolkit';
import { ROLES } from '../../utils/constants';

// Demo users for quick login
const DEMO_USERS = {
  admin: {
    id: 'USR-001',
    name: 'Rajesh Kumar',
    email: 'admin@ctms.com',
    role: ROLES.ADMIN,
    department: 'Administration',
    branch: 'Head Office - Mumbai',
    avatar: null,
    phone: '9876543210',
  },
  customer: {
    id: 'USR-010',
    name: 'Priya Sharma',
    email: 'priya@customer.com',
    role: ROLES.CUSTOMER,
    department: null,
    branch: null,
    avatar: null,
    phone: '9876543220',
  },
  support: {
    id: 'USR-003',
    name: 'Amit Patel',
    email: 'amit@ctms.com',
    role: ROLES.SUPPORT_EXECUTIVE,
    department: 'Customer Care',
    branch: 'Head Office - Mumbai',
    avatar: null,
    phone: '9876543212',
  },
  teamlead: {
    id: 'USR-004',
    name: 'Sneha Reddy',
    email: 'sneha@ctms.com',
    role: ROLES.TEAM_LEAD,
    department: 'Technical Support',
    branch: 'Branch - Bangalore',
    avatar: null,
    phone: '9876543213',
  },
  engineer: {
    id: 'USR-005',
    name: 'Vikram Singh',
    email: 'vikram@ctms.com',
    role: ROLES.ENGINEER,
    department: 'IT',
    branch: 'Branch - Delhi',
    avatar: null,
    phone: '9876543214',
  },
  manager: {
    id: 'USR-002',
    name: 'Ananya Desai',
    email: 'ananya@ctms.com',
    role: ROLES.MANAGER,
    department: 'Operations',
    branch: 'Head Office - Mumbai',
    avatar: null,
    phone: '9876543211',
  },
};

const getPersistedAuth = () => {
  try {
    const user = localStorage.getItem('ctms-auth-user');
    const token = localStorage.getItem('ctms-auth-token');
    if (user && token) {
      return {
        user: JSON.parse(user),
        token,
        refreshToken: localStorage.getItem('ctms-auth-refresh-token'),
        isAuthenticated: true,
      };
    }
  } catch (e) {
    console.error(e);
  }
  return {
    user: null,
    token: null,
    refreshToken: null,
    isAuthenticated: false,
  };
};

const persistedAuth = getPersistedAuth();

const initialState = {
  user: persistedAuth.user,
  token: persistedAuth.token,
  refreshToken: persistedAuth.refreshToken,
  isAuthenticated: persistedAuth.isAuthenticated,
  loading: false,
  error: null,
  demoUsers: DEMO_USERS,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },
    loginSuccess(state, action) {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token || 'mock-jwt-token-' + Date.now();
      state.refreshToken = action.payload.refreshToken || 'mock-refresh-token-' + Date.now();
      state.error = null;
      try {
        localStorage.setItem('ctms-auth-user', JSON.stringify(state.user));
        localStorage.setItem('ctms-auth-token', state.token);
        localStorage.setItem('ctms-auth-refresh-token', state.refreshToken);
      } catch (e) {
        console.error(e);
      }
    },
    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      try {
        localStorage.removeItem('ctms-auth-user');
        localStorage.removeItem('ctms-auth-token');
        localStorage.removeItem('ctms-auth-refresh-token');
      } catch (e) {
        console.error(e);
      }
    },
    updateProfile(state, action) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        try {
          localStorage.setItem('ctms-auth-user', JSON.stringify(state.user));
        } catch (e) {
          console.error(e);
        }
      }
    },
    clearError(state) {
      state.error = null;
    },
    // Quick demo login
    demoLogin(state, action) {
      const role = action.payload;
      const user = DEMO_USERS[role];
      if (user) {
        state.user = user;
        state.token = `mock-jwt-${role}-${Date.now()}`;
        state.refreshToken = `mock-refresh-${role}-${Date.now()}`;
        state.isAuthenticated = true;
        state.loading = false;
        state.error = null;
        try {
          localStorage.setItem('ctms-auth-user', JSON.stringify(state.user));
          localStorage.setItem('ctms-auth-token', state.token);
          localStorage.setItem('ctms-auth-refresh-token', state.refreshToken);
        } catch (e) {
          console.error(e);
        }
      }
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateProfile, clearError, demoLogin } = authSlice.actions;
export default authSlice.reducer;
