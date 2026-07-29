import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Card, CardContent, Typography, TextField, Grid, IconButton, Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, useTheme } from '@mui/material';
import { Add, Edit, TrendingUp, ArrowDownward } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { updateEscalationRule, addEscalationRule } from '../../store/slices/settingsSlice';

const levelColors = ['#3b82f6', '#f59e0b', '#f97316', '#ef4444'];

export default function EscalationRulesPage() {
  const dispatch = useDispatch();
  const rules = useSelector(state => state.settings.escalationRules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ level: rules.length + 1, duration: 30, unit: 'minutes', notifyRole: '', label: '' });

  const handleSave = () => { dispatch(addEscalationRule(form)); setDialogOpen(false); };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="Escalation Rules" subtitle="Configure automatic escalation workflow when tickets are not updated"
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Escalation Rules' }]}>
        <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)} sx={{ borderRadius: '10px' }}>Add Level</Button>
      </PageHeader>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
          {rules.map((rule, i) => (
            <React.Fragment key={rule.id}>
              <Card sx={{ mb: 0, borderLeft: `4px solid ${levelColors[i] || '#6366f1'}`, '&:hover': { transform: 'translateX(4px)' }, transition: 'all 0.2s' }}>
                <CardContent sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: `${levelColors[i] || '#6366f1'}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: levelColors[i] || '#6366f1' }}>L{rule.level}</Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{rule.label}</Typography>
                    <Typography variant="caption" color="text.secondary">After {rule.duration} {rule.unit} of inactivity</Typography>
                  </Box>
                  <Chip label={rule.notifyRole} size="small" sx={{ fontWeight: 600, fontSize: '0.7rem' }} />
                </CardContent>
              </Card>
              {i < rules.length - 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 0.5 }}>
                  <ArrowDownward sx={{ fontSize: 20, color: 'text.disabled' }} />
                </Box>
              )}
            </React.Fragment>
          ))}
        </Box>
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Add Escalation Level</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Duration" type="number" value={form.duration} onChange={(e) => setForm(p => ({ ...p, duration: Number(e.target.value) }))} sx={{ mt: 1, mb: 2 }} />
          <TextField select fullWidth label="Unit" value={form.unit} onChange={(e) => setForm(p => ({ ...p, unit: e.target.value }))} sx={{ mb: 2 }}>
            <MenuItem value="minutes">Minutes</MenuItem><MenuItem value="hours">Hours</MenuItem>
          </TextField>
          <TextField fullWidth label="Notify Role" value={form.notifyRole} onChange={(e) => setForm(p => ({ ...p, notifyRole: e.target.value }))} sx={{ mb: 2 }} />
          <TextField fullWidth label="Label" value={form.label} onChange={(e) => setForm(p => ({ ...p, label: e.target.value }))} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}><Button onClick={() => setDialogOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSave}>Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
