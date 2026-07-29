import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Card, CardContent, Typography, Grid, Switch, TextField,
  Divider, Button, useTheme, Select, MenuItem, FormControl, InputLabel,
  Tab, Tabs, Paper, Avatar, RadioGroup, FormControlLabel, Radio
} from '@mui/material';
import {
  Save, Notifications, Language, AccessTime, Palette, Shield,
  Security, DarkMode, LightMode, DesktopWindows, Chat, Email
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { useThemeMode } from '../../theme/ThemeContext';

export default function UserSettingsPage() {
  const theme = useTheme();
  const { enqueueSnackbar } = useSnackbar();
  const { isDark, toggleTheme } = useThemeMode();
  const [activeTab, setActiveTab] = useState(0);

  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    smsAlerts: false,
    whatsappAlerts: false,
    pushAlerts: true,
    weeklyDigest: true,
  });

  const [generalSettings, setGeneralSettings] = useState({
    language: 'English (US)',
    timezone: 'Asia/Kolkata (IST)',
    dateFormat: 'DD/MM/YYYY',
  });

  const [themePreset, setThemePreset] = useState('indigo');

  const handleNotificationToggle = (name) => {
    setNotificationSettings(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const handleGeneralChange = (e) => {
    setGeneralSettings(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    enqueueSnackbar('Settings and preferences saved successfully!', { variant: 'success' });
  };

  // Card Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut', staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Settings & Preferences"
        subtitle="Configure your theme, notifications, localization and regional options"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'User' }, { label: 'Settings' }]}
      />

      <Grid container spacing={3}>
        {/* Navigation Tabs (Vertical on desktop, Horizontal on mobile) */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Card sx={{ p: 1, borderRadius: '16px' }}>
            <Tabs
              orientation="vertical"
              value={activeTab}
              onChange={(e, val) => setActiveTab(val)}
              variant="scrollable"
              sx={{
                borderRight: { md: 1 },
                borderColor: 'divider',
                '& .MuiTab-root': {
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  py: 1.5,
                  px: 2,
                  borderRadius: '10px',
                  minHeight: 48,
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                  mb: 0.5,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: '#fff',
                    fontWeight: 600,
                  }
                },
                '& .MuiTabs-indicator': {
                  display: 'none'
                }
              }}
            >
              <Tab icon={<Palette sx={{ fontSize: 18 }} />} iconPosition="start" label="Appearance" />
              <Tab icon={<Notifications sx={{ fontSize: 18 }} />} iconPosition="start" label="Notifications" />
              <Tab icon={<Language sx={{ fontSize: 18 }} />} iconPosition="start" label="Localization" />
              <Tab icon={<Shield sx={{ fontSize: 18 }} />} iconPosition="start" label="Privacy & Security" />
            </Tabs>
          </Card>
        </Grid>

        {/* Content Panels */}
        <Grid size={{ xs: 12, md: 9 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
            >
              <Card sx={{ p: 1, borderRadius: '16px', border: `1px solid ${theme.palette.divider}` }}>
                <CardContent sx={{ p: 2 }}>
                  {activeTab === 0 && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Appearance</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
                        Customize how the application looks and feels on your device.
                      </Typography>

                      <Grid container spacing={3}>
                        <Grid size={{ xs: 12 }}>
                          <Paper
                            elevation={0}
                            sx={{
                              p: 2.5,
                              borderRadius: '12px',
                              border: `1px solid ${theme.palette.divider}`,
                              background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>Interface Theme</Typography>
                                <Typography variant="caption" color="text.secondary">Toggle between light and dark modes</Typography>
                              </Box>
                              <Button
                                variant="outlined"
                                onClick={toggleTheme}
                                startIcon={isDark ? <LightMode /> : <DarkMode />}
                                sx={{ borderRadius: '10px' }}
                              >
                                {isDark ? 'Light Mode' : 'Dark Mode'}
                              </Button>
                            </Box>
                          </Paper>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>Color Theme Presets</Typography>
                          <RadioGroup
                            row
                            value={themePreset}
                            onChange={(e) => {
                              setThemePreset(e.target.value);
                              enqueueSnackbar(`Applied ${e.target.value} theme preset`, { variant: 'success' });
                            }}
                            sx={{ gap: 2 }}
                          >
                            {[
                              { key: 'indigo', color: '#6366f1', label: 'Classic Indigo' },
                              { key: 'violet', color: '#8b5cf6', label: 'Vibrant Violet' },
                              { key: 'teal', color: '#0d9488', label: 'Sea Teal' },
                              { key: 'rose', color: '#e11d48', label: 'Sunset Rose' }
                            ].map((preset) => (
                              <Paper
                                key={preset.key}
                                elevation={0}
                                sx={{
                                  p: 1.5,
                                  borderRadius: '12px',
                                  border: `2px solid ${themePreset === preset.key ? preset.color : 'transparent'}`,
                                  cursor: 'pointer',
                                  transition: 'all 0.2s',
                                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1.5
                                }}
                                onClick={() => setThemePreset(preset.key)}
                              >
                                <Box sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: preset.color }} />
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>{preset.label}</Typography>
                                <Radio value={preset.key} size="small" sx={{ display: 'none' }} />
                              </Paper>
                            ))}
                          </RadioGroup>
                        </Grid>
                      </Grid>
                    </Box>
                  )}

                  {activeTab === 1 && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Notifications</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
                        Choose how and when you want to receive alerts and digests.
                      </Typography>

                      <Box>
                        {[
                          { key: 'emailAlerts', icon: <Email />, title: 'Email Notifications', desc: 'Send email updates for new complaints, assignment, and status changes.' },
                          { key: 'pushAlerts', icon: <DesktopWindows />, title: 'Desktop Push Alerts', desc: 'Display native browser notifications for real-time ticket alerts.' },
                          { key: 'smsAlerts', icon: <Notifications />, title: 'SMS Direct Alerts', desc: 'Text messages for high priority escalations and system breaches.' },
                          { key: 'whatsappAlerts', icon: <Chat />, title: 'WhatsApp Integration', desc: 'Send automated WhatsApp status updates to customer contact numbers.' }
                        ].map((item, index) => (
                          <motion.div key={item.key} variants={itemVariants}>
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                py: 2,
                                borderBottom: index < 3 ? `1px solid ${theme.palette.divider}` : 'none'
                              }}
                            >
                              <Avatar sx={{ bgcolor: 'primary.main', color: '#fff', width: 40, height: 40 }}>
                                {item.icon}
                              </Avatar>
                              <Box sx={{ flex: 1 }}>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.title}</Typography>
                                <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
                              </Box>
                              <Switch
                                checked={notificationSettings[item.key]}
                                onChange={() => handleNotificationToggle(item.key)}
                              />
                            </Box>
                          </motion.div>
                        ))}
                      </Box>
                    </Box>
                  )}

                  {activeTab === 2 && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Localization</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
                        Configure regional dates, languages, and timezones.
                      </Typography>

                      <Grid container spacing={3} sx={{ py: 1 }}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <FormControl fullWidth>
                            <InputLabel id="lang-pref-label">Preferred Language</InputLabel>
                            <Select
                              labelId="lang-pref-label"
                              name="language"
                              value={generalSettings.language}
                              onChange={handleGeneralChange}
                              label="Preferred Language"
                            >
                              <MenuItem value="English (US)">English (US)</MenuItem>
                              <MenuItem value="English (UK)">English (UK)</MenuItem>
                              <MenuItem value="Hindi (हिन्दी)">Hindi (हिन्दी)</MenuItem>
                              <MenuItem value="Tamil (தமிழ்)">Tamil (தமிழ்)</MenuItem>
                              <MenuItem value="Spanish (Español)">Spanish (Español)</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                          <FormControl fullWidth>
                            <InputLabel id="timezone-pref-label">System Timezone</InputLabel>
                            <Select
                              labelId="timezone-pref-label"
                              name="timezone"
                              value={generalSettings.timezone}
                              onChange={handleGeneralChange}
                              label="System Timezone"
                            >
                              <MenuItem value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</MenuItem>
                              <MenuItem value="UTC (GMT)">UTC (GMT)</MenuItem>
                              <MenuItem value="America/New_York (EST)">America/New_York (EST)</MenuItem>
                              <MenuItem value="Europe/London (BST)">Europe/London (BST)</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                          <FormControl fullWidth>
                            <InputLabel id="format-pref-label">Date Format</InputLabel>
                            <Select
                              labelId="format-pref-label"
                              name="dateFormat"
                              value={generalSettings.dateFormat}
                              onChange={handleGeneralChange}
                              label="Date Format"
                            >
                              <MenuItem value="DD/MM/YYYY">DD/MM/YYYY (e.g. 20/07/2026)</MenuItem>
                              <MenuItem value="MM/DD/YYYY">MM/DD/YYYY (e.g. 07/20/2026)</MenuItem>
                              <MenuItem value="YYYY-MM-DD">YYYY-MM-DD (e.g. 2026-07-20)</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                      </Grid>
                    </Box>
                  )}

                  {activeTab === 3 && (
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Privacy & Security</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
                        Configure secure logins, IP audits, and workspace session timeouts.
                      </Typography>

                      <Box>
                        {[
                          { key: 'auditLogs', title: 'Action Auditing', desc: 'Log actions taken within the portal for compliance tracking.' },
                          { key: 'twoFactor', title: 'Two-Factor Authentication', desc: 'Secure logins with authentication codes from mobile apps.' },
                          { key: 'sessionTimeout', title: 'Auto Timeout Session', desc: 'Sign out automatically after 30 minutes of idle time.' }
                        ].map((item, index) => (
                          <motion.div key={item.key} variants={itemVariants}>
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                py: 2,
                                borderBottom: index < 2 ? `1px solid ${theme.palette.divider}` : 'none'
                              }}
                            >
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.title}</Typography>
                                <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
                              </Box>
                              <Switch defaultChecked={index === 0 || index === 2} />
                            </Box>
                          </motion.div>
                        ))}
                      </Box>
                    </Box>
                  )}

                  <Divider sx={{ my: 3 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <Button
                      variant="contained"
                      onClick={handleSaveSettings}
                      startIcon={<Save />}
                      sx={{ borderRadius: '10px', px: 3 }}
                    >
                      Save Settings
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </Grid>
      </Grid>
    </Box>
  );
}
