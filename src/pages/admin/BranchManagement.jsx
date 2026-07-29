import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Card, CardContent, Typography, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Chip, Grid, useTheme } from '@mui/material';
import { Add, Edit, Delete, LocationOn } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { addBranch, updateBranch, deleteBranch } from '../../store/slices/settingsSlice';

export default function BranchManagement() {
  const dispatch = useDispatch();
  const branches = useSelector(state => state.settings.branches);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editBranch, setEditBranch] = useState(null);
  const [form, setForm] = useState({ name: '', address: '', phone: '' });

  const handleOpen = (branch = null) => {
    setEditBranch(branch);
    setForm(branch ? { name: branch.name, address: branch.address, phone: branch.phone } : { name: '', address: '', phone: '' });
    setDialogOpen(true);
  };
  const handleSave = () => {
    if (editBranch) dispatch(updateBranch({ id: editBranch.id, ...form }));
    else dispatch(addBranch(form));
    setDialogOpen(false);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="Branch Management" subtitle={`${branches.length} branches configured`}
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Branches' }]}>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()} sx={{ borderRadius: '10px' }}>Add Branch</Button>
      </PageHeader>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Grid container spacing={2}>
          {branches.map(branch => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={branch.id}>
              <Card sx={{ '&:hover': { transform: 'translateY(-2px)' }, transition: 'all 0.2s' }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    <Box sx={{ width: 40, height: 40, borderRadius: '10px', bgcolor: '#f9731615', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <LocationOn sx={{ color: '#f97316', fontSize: 20 }} />
                    </Box>
                    <Box sx={{ flex: 1 }}><Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{branch.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{branch.phone}</Typography></Box>
                    <Chip label={branch.status} size="small" sx={{ bgcolor: '#10b98115', color: '#10b981', fontSize: '0.65rem', fontWeight: 600 }} />
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>{branch.address}</Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton size="small" onClick={() => handleOpen(branch)}><Edit sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" onClick={() => dispatch(deleteBranch(branch.id))}><Delete sx={{ fontSize: 16 }} /></IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </motion.div>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>{editBranch ? 'Edit Branch' : 'Add Branch'}</DialogTitle>
        <DialogContent>
          <TextField fullWidth label="Branch Name" value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} sx={{ mt: 1, mb: 2 }} />
          <TextField fullWidth label="Address" value={form.address} onChange={(e) => setForm(p => ({ ...p, address: e.target.value }))} sx={{ mb: 2 }} />
          <TextField fullWidth label="Phone" value={form.phone} onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}><Button onClick={() => setDialogOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSave}>Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
