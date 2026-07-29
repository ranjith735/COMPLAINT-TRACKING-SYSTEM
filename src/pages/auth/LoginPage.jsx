import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box, Typography, TextField, Button, IconButton, InputAdornment,
  FormControlLabel, Checkbox, Alert, Menu, MenuItem, ListItemIcon, ListItemText,
} from '@mui/material';
import { Visibility, VisibilityOff, Login as LoginIcon, Key as KeyIcon } from '@mui/icons-material';
import { demoLogin, loginSuccess } from '../../store/slices/authSlice';
import { ROLES } from '../../utils/constants';

const demoAccounts = [
  { key: 'admin', label: 'Admin', role: ROLES.ADMIN, color: '#6366f1' },
  { key: 'manager', label: 'Manager', role: ROLES.MANAGER, color: '#8b5cf6' },
  { key: 'teamlead', label: 'Team Lead', role: ROLES.TEAM_LEAD, color: '#3b82f6' },
  { key: 'support', label: 'Support', role: ROLES.SUPPORT_EXECUTIVE, color: '#10b981' },
  { key: 'engineer', label: 'Engineer', role: ROLES.ENGINEER, color: '#f59e0b' },
  { key: 'customer', label: 'Customer', role: ROLES.CUSTOMER, color: '#ec4899' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { error, loading } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [demoAnchor, setDemoAnchor] = useState(null);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    setLoginError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    let valid = true;
    const newErrors = { email: '', password: '' };

    if (!formData.email) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (formData.password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;

    // Check credentials against demo accounts
    const emailToKeyMap = {
      'admin@ctms.com': 'admin',
      'ananya@ctms.com': 'manager',
      'sneha@ctms.com': 'teamlead',
      'amit@ctms.com': 'support',
      'vikram@ctms.com': 'engineer',
      'priya@customer.com': 'customer',
    };

    const inputEmail = formData.email.toLowerCase();
    const userKey = emailToKeyMap[inputEmail];

    if (userKey) {
      dispatch(demoLogin(userKey));
      navigate('/dashboard', { replace: true });
    } else {
      let userFound = false;
      try {
        const stored = localStorage.getItem('ctms-registered-users');
        const registered = stored ? JSON.parse(stored) : [];
        const matchedUser = registered.find(u => u.email === inputEmail);

        if (matchedUser) {
          userFound = true;
          if (matchedUser.password === formData.password) {
            const { password, ...sanitizedUser } = matchedUser;
            dispatch(loginSuccess({ user: sanitizedUser }));
            navigate('/dashboard', { replace: true });
          } else {
            newErrors.password = 'Incorrect password';
            setErrors(newErrors);
            return;
          }
        }
      } catch (e) {
        console.error(e);
      }

      if (!userFound) {
        newErrors.email = 'This email address is not registered';
        setErrors(newErrors);
        return;
      }
    }
  };

  const handleDemoLogin = (key) => {
    dispatch(demoLogin(key));
    setDemoAnchor(null);
    navigate('/dashboard', { replace: true });
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>Welcome back</Typography>
        <IconButton
          size="small"
          onClick={(e) => setDemoAnchor(e.currentTarget)}
          sx={{
            color: 'primary.main',
            bgcolor: 'action.hover',
            '&:hover': { bgcolor: 'action.selected' },
          }}
          title="Demo Accounts"
        >
          <KeyIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Sign in to your account to continue
      </Typography>

      {loginError && <Alert severity="error" sx={{ mb: 2, borderRadius: '10px' }}>{loginError}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2, borderRadius: '10px' }}>{error}</Alert>}

      <form onSubmit={handleLogin} autoComplete="off">
        <TextField
          fullWidth
          name="email"
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          placeholder="admin@ctms.com"
          sx={{ mb: 2 }}
          autoFocus
          autoComplete="one-time-code"
        />
        <TextField
          fullWidth
          name="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={formData.password}
          onChange={handleChange}
          error={Boolean(errors.password)}
          helperText={errors.password}
          placeholder="Enter your password"
          sx={{ mb: 1.5 }}
          autoComplete="new-password"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                    {showPassword ? <VisibilityOff sx={{ fontSize: 18 }} /> : <Visibility sx={{ fontSize: 18 }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }
          }}
        />

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
          <FormControlLabel
            control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} color="primary" sx={{ '& .MuiSvgIcon-root': { fontSize: 20 } }} />}
            label={<Typography variant="body2">Remember me</Typography>}
          />
          <Typography
            variant="body2"
            sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
            onClick={() => navigate('/forgot-password')}
          >
            Forgot password?
          </Typography>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={loading}
          startIcon={<LoginIcon />}
          sx={{
            py: 1.3,
            borderRadius: '12px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #818cf8, #6366f1)',
            }
          }}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Don't have an account?{' '}
          <Typography
            component="span"
            variant="caption"
            sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
            onClick={() => navigate('/register')}
          >
            Sign up
          </Typography>
        </Typography>
      </Box>

      {/* Demo Accounts Menu */}
      <Menu
        anchorEl={demoAnchor}
        open={Boolean(demoAnchor)}
        onClose={() => setDemoAnchor(null)}
        slotProps={{
          paper: {
            sx: {
              width: 200,
              mt: 1,
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            }
          }
        }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>Demo Roles</Typography>
        </Box>
        {demoAccounts.map(account => (
          <MenuItem key={account.key} onClick={() => handleDemoLogin(account.key)}>
            <ListItemIcon>
              <KeyIcon sx={{ fontSize: 16, color: account.color }} />
            </ListItemIcon>
            <ListItemText primary={account.label} slotProps={{ primary: { fontSize: '0.82rem', fontWeight: 500 } }} />
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
