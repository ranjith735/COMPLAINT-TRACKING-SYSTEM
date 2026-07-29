import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Alert } from '@mui/material';
import { Email } from '@mui/icons-material';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>Reset Password</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Enter your email and we'll send you a reset link
      </Typography>

      {sent ? (
        <Alert severity="success" sx={{ mb: 2, borderRadius: '10px' }}>
          Password reset link sent to {email}. Please check your inbox.
        </Alert>
      ) : (
        <form onSubmit={handleSubmit}>
          <TextField fullWidth label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 3 }} autoFocus />
          <Button type="submit" fullWidth variant="contained" size="large" startIcon={<Email />}
            sx={{ py: 1.3, borderRadius: '12px', fontWeight: 600, background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
            Send Reset Link
          </Button>
        </form>
      )}

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="caption" sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600 }} onClick={() => navigate('/login')}>
          ← Back to Sign In
        </Typography>
      </Box>
    </Box>
  );
}
