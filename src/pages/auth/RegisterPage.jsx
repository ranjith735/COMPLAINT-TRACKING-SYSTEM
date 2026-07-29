import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Alert, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { PersonAdd } from '@mui/icons-material';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', role: 'Admin' });
  const [errors, setErrors] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    const newErrors = { name: '', email: '', phone: '', password: '', confirmPassword: '' };

    if (!form.name.trim()) {
      newErrors.name = 'Full Name is required';
      valid = false;
    }
    if (!form.email.trim()) {
      newErrors.email = 'Email Address is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
      valid = false;
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
      valid = false;
    }
    if (!form.password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (form.password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
      valid = false;
    }
    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      valid = false;
    }

    const inputEmail = form.email.trim().toLowerCase();
    const demoEmails = [
      'admin@ctms.com',
      'ananya@ctms.com',
      'sneha@ctms.com',
      'amit@ctms.com',
      'vikram@ctms.com',
    ];

    if (valid) {
      if (demoEmails.includes(inputEmail)) {
        newErrors.email = 'This email address is already registered';
        valid = false;
      } else {
        try {
          const stored = localStorage.getItem('ctms-registered-users');
          const registered = stored ? JSON.parse(stored) : [];
          if (registered.some(u => u.email === inputEmail)) {
            newErrors.email = 'This email address is already registered';
            valid = false;
          }
        } catch (e) {
          console.error(e);
        }
      }
    }

    setErrors(newErrors);

    if (!valid) return;

    try {
      const stored = localStorage.getItem('ctms-registered-users');
      const registered = stored ? JSON.parse(stored) : [];
      const newUser = {
        id: `USR-${Date.now().toString().slice(-3)}`,
        name: form.name.trim(),
        email: inputEmail,
        phone: form.phone.trim(),
        password: form.password,
        role: form.role,
        status: 'Active',
        createdDate: new Date().toISOString(),
      };
      registered.push(newUser);
      localStorage.setItem('ctms-registered-users', JSON.stringify(registered));
    } catch (e) {
      console.error(e);
    }

    setSuccess(true);
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>Sign Up</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Register to submit and track complaints</Typography>

      {success && <Alert severity="success" sx={{ mb: 2, borderRadius: '10px' }}>Account created! Redirecting to login...</Alert>}

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          name="name"
          label="Full Name"
          value={form.name}
          onChange={handleChange}
          error={Boolean(errors.name)}
          helperText={errors.name}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          name="email"
          label="Email Address"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          name="phone"
          label="Phone Number"
          value={form.phone}
          onChange={handleChange}
          error={Boolean(errors.phone)}
          helperText={errors.phone}
          sx={{ mb: 2 }}
        />
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Register As (Role)</InputLabel>
          <Select
            name="role"
            value={form.role}
            onChange={handleChange}
            label="Register As (Role)"
          >
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Manager">Manager</MenuItem>
            <MenuItem value="Team Lead">Team Lead</MenuItem>
            <MenuItem value="Support Executive">Support Executive</MenuItem>
            <MenuItem value="Engineer">Engineer</MenuItem>
            <MenuItem value="Customer">Customer</MenuItem>
          </Select>
        </FormControl>
        <TextField
          fullWidth
          name="password"
          label="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={Boolean(errors.password)}
          helperText={errors.password}
          sx={{ mb: 2 }}
        />
        <TextField
          fullWidth
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={Boolean(errors.confirmPassword)}
          helperText={errors.confirmPassword}
          sx={{ mb: 3 }}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          startIcon={<PersonAdd />}
          sx={{
            py: 1.3,
            borderRadius: '12px',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            '&:hover': {
              background: 'linear-gradient(135deg, #818cf8, #6366f1)'
            }
          }}
        >
          Sign Up
        </Button>
      </form>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Already have an account?{' '}
          <Typography
            component="span"
            variant="caption"
            sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
            onClick={() => navigate('/login')}
          >
            Sign in
          </Typography>
        </Typography>
      </Box>
    </Box>
  );
}
