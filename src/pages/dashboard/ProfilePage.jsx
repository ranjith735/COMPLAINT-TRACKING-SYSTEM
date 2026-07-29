import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Card, CardContent, Typography, Grid, TextField, Button, Avatar,
  Divider, Tab, Tabs, useTheme, CardHeader, Paper, Switch, FormControlLabel,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip,
  FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import { Save, Lock, Person, Shield, History, CloudUpload, Badge } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { updateProfile } from '../../store/slices/authSlice';
import { getInitials } from '../../utils/formatters';
import { ROLES, DEPARTMENTS, BRANCHES } from '../../utils/constants';

export default function ProfilePage() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const user = useSelector((state) => state.auth.user);
  const auditLogs = useSelector((state) => state.settings.auditLogs) || [];

  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    role: user?.role || '',
    department: user?.department || '',
    branch: user?.branch || '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Filter audit logs for the current user
  const userLogs = auditLogs.filter(log => log.user === user?.name).slice(0, 5);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordChange = (e) => {
    setPasswordData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      enqueueSnackbar('Name and Email are required', { variant: 'error' });
      return;
    }
    dispatch(updateProfile(formData));
    enqueueSnackbar('Profile updated successfully!', { variant: 'success' });
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      enqueueSnackbar('All password fields are required', { variant: 'error' });
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      enqueueSnackbar('New passwords do not match', { variant: 'error' });
      return;
    }
    enqueueSnackbar('Password updated successfully!', { variant: 'success' });
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="My Profile"
        subtitle="Manage your personal details, security settings and activity logs"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'User' }, { label: 'Profile' }]}
      />

      <Grid container spacing={3}>
        {/* Profile Card Summary */}
        <Grid size={{ xs: 12, md: 4 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mb: 2,
                    fontSize: '2rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
                  }}
                >
                  {getInitials(user?.name)}
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>{user?.name}</Typography>
                <Chip
                  label={user?.role}
                  size="small"
                  sx={{
                    bgcolor: 'primary.main',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.72rem',
                    mt: 1,
                    mb: 3,
                  }}
                />
                
                <Box sx={{ width: '100%', textAlign: 'left', mb: 2 }}>
                  <Typography variant="caption" color="text.secondary">Email Address</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{user?.email}</Typography>
                </Box>
                
                <Box sx={{ width: '100%', textAlign: 'left', mb: 2 }}>
                  <Typography variant="caption" color="text.secondary">Phone Number</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{user?.phone || 'N/A'}</Typography>
                </Box>

                <Box sx={{ width: '100%', textAlign: 'left', mb: 2 }}>
                  <Typography variant="caption" color="text.secondary">Department</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{user?.department || 'N/A'}</Typography>
                </Box>

                <Box sx={{ width: '100%', textAlign: 'left' }}>
                  <Typography variant="caption" color="text.secondary">Branch</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{user?.branch || 'N/A'}</Typography>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Tab Controls and Forms */}
        <Grid size={{ xs: 12, md: 8 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={activeTab} onChange={(e, val) => setActiveTab(val)} sx={{ px: 2 }}>
                  <Tab icon={<Person sx={{ fontSize: 18 }} />} iconPosition="start" label="Personal Info" />
                  <Tab icon={<Lock sx={{ fontSize: 18 }} />} iconPosition="start" label="Security" />
                  <Tab icon={<History sx={{ fontSize: 18 }} />} iconPosition="start" label="Recent Activity" />
                </Tabs>
              </Box>

              <CardContent sx={{ p: 3 }}>
                {activeTab === 0 && (
                  <form onSubmit={handleSaveProfile}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3 }}>Personal Details</Typography>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Full Name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Phone Number"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth>
                          <InputLabel id="profile-role-label">Role</InputLabel>
                          <Select
                            labelId="profile-role-label"
                            name="role"
                            value={formData.role}
                            label="Role"
                            onChange={handleInputChange}
                          >
                            {Object.values(ROLES).map((role) => (
                              <MenuItem key={role} value={role}>{role}</MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth>
                          <InputLabel id="profile-dept-label">Department</InputLabel>
                          <Select
                            labelId="profile-dept-label"
                            name="department"
                            value={formData.department}
                            label="Department"
                            onChange={handleInputChange}
                          >
                            <MenuItem value="">None / External</MenuItem>
                            {DEPARTMENTS.map((dept) => (
                              <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth>
                          <InputLabel id="profile-branch-label">Branch</InputLabel>
                          <Select
                            labelId="profile-branch-label"
                            name="branch"
                            value={formData.branch}
                            label="Branch"
                            onChange={handleInputChange}
                          >
                            <MenuItem value="">None / External</MenuItem>
                            {BRANCHES.map((branch) => (
                              <MenuItem key={branch} value={branch}>{branch}</MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<Save />}
                      sx={{ mt: 3, borderRadius: '10px' }}
                    >
                      Save Settings
                    </Button>
                  </form>
                )}

                {activeTab === 1 && (
                  <form onSubmit={handleUpdatePassword}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3 }}>Change Password</Typography>
                    <Grid container spacing={2} sx={{ maxWidth: 480 }}>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          label="Current Password"
                          name="currentPassword"
                          type="password"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          label="New Password"
                          name="newPassword"
                          type="password"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          label="Confirm New Password"
                          name="confirmPassword"
                          type="password"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                        />
                      </Grid>
                    </Grid>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<Lock />}
                      sx={{ mt: 3, borderRadius: '10px' }}
                    >
                      Update Password
                    </Button>
                  </form>
                )}

                {activeTab === 2 && (
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>Login & Audit History</Typography>
                    {userLogs.length === 0 ? (
                      <Typography variant="body2" color="text.secondary">No recent logs found.</Typography>
                    ) : (
                      <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${theme.palette.divider}`, borderRadius: '12px' }}>
                        <Table size="small">
                          <TableHead>
                            <TableRow sx={{ bgcolor: 'action.hover' }}>
                              <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                              <TableCell sx={{ fontWeight: 600 }}>Details</TableCell>
                              <TableCell sx={{ fontWeight: 600 }}>IP Address</TableCell>
                              <TableCell sx={{ fontWeight: 600 }}>Browser</TableCell>
                              <TableCell sx={{ fontWeight: 600 }}>Timestamp</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {userLogs.map((log) => (
                              <TableRow key={log.id}>
                                <TableCell>
                                  <Chip
                                    label={log.action}
                                    size="small"
                                    sx={{
                                      fontSize: '0.65rem',
                                      fontWeight: 700,
                                      bgcolor: log.action.includes('LOGIN') ? '#10b98115' : '#6366f115',
                                      color: log.action.includes('LOGIN') ? '#10b981' : '#6366f1',
                                    }}
                                  />
                                </TableCell>
                                <TableCell sx={{ fontSize: '0.78rem' }}>{log.details}</TableCell>
                                <TableCell sx={{ fontSize: '0.78rem' }}>{log.ipAddress}</TableCell>
                                <TableCell sx={{ fontSize: '0.78rem' }}>{log.browser}</TableCell>
                                <TableCell sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                                  {new Date(log.timestamp).toLocaleString()}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )}
                  </Box>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
}
