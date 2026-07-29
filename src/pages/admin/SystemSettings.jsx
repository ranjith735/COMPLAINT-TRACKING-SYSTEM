import React from 'react';
import { Box, Card, CardContent, Typography, Grid, Switch, TextField, Divider, Button, useTheme } from '@mui/material';
import { Save, Email, Sms, WhatsApp, Notifications } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';

export default function SystemSettings() {
  const theme = useTheme();
  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="System Settings" subtitle="Configure global system settings"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Settings' }]}>
        <Button variant="contained" startIcon={<Save />} sx={{ borderRadius: '10px' }}>Save Changes</Button>
      </PageHeader>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>General Settings</Typography>
              <TextField fullWidth label="Organization Name" defaultValue="CTMS Enterprise" sx={{ mb: 2 }} />
              <TextField fullWidth label="Support Email" defaultValue="support@ctms.com" sx={{ mb: 2 }} />
              <TextField fullWidth label="Support Phone" defaultValue="+91 1800-CTMS-HELP" sx={{ mb: 2 }} />
              <TextField fullWidth label="Timezone" defaultValue="Asia/Kolkata (IST)" sx={{ mb: 2 }} />
              <TextField fullWidth label="Date Format" defaultValue="DD/MM/YYYY" />
            </CardContent></Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Notification Channels</Typography>
              {[
                { icon: <Email sx={{ fontSize: 20 }} />, label: 'Email Notifications', desc: 'Send email alerts for ticket events', defaultChecked: true },
                { icon: <Sms sx={{ fontSize: 20 }} />, label: 'SMS Notifications', desc: 'Send SMS alerts for critical events', defaultChecked: false },
                { icon: <WhatsApp sx={{ fontSize: 20 }} />, label: 'WhatsApp Notifications', desc: 'Send WhatsApp messages for updates', defaultChecked: false },
                { icon: <Notifications sx={{ fontSize: 20 }} />, label: 'Push Notifications', desc: 'Browser push notifications', defaultChecked: true },
              ].map((item, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.5, borderBottom: i < 3 ? `1px solid ${theme.palette.divider}` : 'none' }}>
                  <Box sx={{ color: 'primary.main' }}>{item.icon}</Box>
                  <Box sx={{ flex: 1 }}><Typography variant="body2" sx={{ fontWeight: 600 }}>{item.label}</Typography>
                    <Typography variant="caption" color="text.secondary">{item.desc}</Typography></Box>
                  <Switch defaultChecked={item.defaultChecked} />
                </Box>
              ))}
            </CardContent></Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Security Settings</Typography>
              {[
                { label: 'Enable CSRF Protection', defaultChecked: true },
                { label: 'Enable Rate Limiting', defaultChecked: true },
                { label: 'Force Password Change (90 days)', defaultChecked: false },
                { label: 'Two-Factor Authentication', defaultChecked: false },
                { label: 'Session Timeout (30 min)', defaultChecked: true },
              ].map((item, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1, borderBottom: i < 4 ? `1px solid ${theme.palette.divider}` : 'none' }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{item.label}</Typography>
                  <Switch defaultChecked={item.defaultChecked} />
                </Box>
              ))}
            </CardContent></Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card><CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Ticket Settings</Typography>
              <TextField fullWidth label="Ticket Prefix" defaultValue="TKT" sx={{ mb: 2 }} />
              <TextField fullWidth label="Auto-Close After (days)" type="number" defaultValue="7" sx={{ mb: 2 }} />
              <TextField fullWidth label="Max Attachments" type="number" defaultValue="5" sx={{ mb: 2 }} />
              <TextField fullWidth label="Max File Size (MB)" type="number" defaultValue="10" />
            </CardContent></Card>
          </Grid>
        </Grid>
      </motion.div>
    </Box>
  );
}
