import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Card, CardContent, Typography, Button, TextField, Dialog, DialogTitle,
  DialogContent, DialogActions, IconButton, Chip, MenuItem, Grid, Avatar, useTheme,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Add, Edit, Delete, Search, PersonAdd } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { addUser, updateUser, deleteUser } from '../../store/slices/userSlice';
import { ROLE_LIST, DEPARTMENTS, BRANCHES } from '../../utils/constants';
import { getInitials, formatDate } from '../../utils/formatters';

export default function UserManagement() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const users = useSelector(state => state.users.items);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', department: '', branch: '' });

  const filteredUsers = users.filter(u =>
    !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpen = (user = null) => {
    if (user) {
      setEditUser(user);
      setForm({ name: user.name, email: user.email, phone: user.phone, role: user.role, department: user.department || '', branch: user.branch || '' });
    } else {
      setEditUser(null);
      setForm({ name: '', email: '', phone: '', role: '', department: '', branch: '' });
    }
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editUser) {
      dispatch(updateUser({ id: editUser.id, ...form }));
    } else {
      dispatch(addUser(form));
    }
    setDialogOpen(false);
  };

  const columns = [
    { field: 'name', headerName: 'Name', flex: 1, minWidth: 200,
      renderCell: (p) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ width: 32, height: 32, fontSize: '0.75rem', bgcolor: 'primary.main' }}>{getInitials(p.row.name)}</Avatar>
          <Box><Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.82rem' }}>{p.row.name}</Typography>
          <Typography variant="caption" color="text.secondary">{p.row.email}</Typography></Box>
        </Box>
      ),
    },
    { field: 'role', headerName: 'Role', width: 150, renderCell: (p) => <Chip label={p.value} size="small" sx={{ fontWeight: 600, fontSize: '0.7rem' }} /> },
    { field: 'department', headerName: 'Department', width: 160, renderCell: (p) => <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{p.value || '—'}</Typography> },
    { field: 'branch', headerName: 'Branch', width: 160, renderCell: (p) => <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{p.value || '—'}</Typography> },
    { field: 'status', headerName: 'Status', width: 100,
      renderCell: (p) => <Chip label={p.value} size="small" sx={{ bgcolor: p.value === 'Active' ? '#10b98115' : '#ef444415', color: p.value === 'Active' ? '#10b981' : '#ef4444', fontWeight: 600, fontSize: '0.7rem' }} />
    },
    { field: 'actions', headerName: '', width: 100, sortable: false,
      renderCell: (p) => (
        <Box><IconButton size="small" onClick={() => handleOpen(p.row)}><Edit sx={{ fontSize: 16 }} /></IconButton>
        <IconButton size="small" onClick={() => dispatch(deleteUser(p.row.id))}><Delete sx={{ fontSize: 16 }} /></IconButton></Box>
      ),
    },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="User Management" subtitle={`${users.length} users registered`}
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Admin' }, { label: 'Users' }]}>
        <Button variant="contained" startIcon={<PersonAdd />} onClick={() => handleOpen()} sx={{ borderRadius: '10px' }}>Add User</Button>
      </PageHeader>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardContent sx={{ p: 2 }}>
            <TextField placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} sx={{ mb: 2, width: 320 }}
              slotProps={{
                input: {
                  startAdornment: <Search sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                }
              }} />
            <DataGrid rows={filteredUsers} columns={columns} pageSizeOptions={[10, 25, 50]} initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
              autoHeight disableRowSelectionOnClick sx={{ border: 'none' }} />
          </CardContent>
        </Card>
      </motion.div>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth slotProps={{ paper: { sx: { borderRadius: '16px' } } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>{editUser ? 'Edit User' : 'Add New User'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={6}><TextField fullWidth label="Name" value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} /></Grid>
            <Grid size={6}><TextField fullWidth label="Email" value={form.email} onChange={(e) => setForm(p => ({ ...p, email: e.target.value }))} /></Grid>
            <Grid size={6}><TextField fullWidth label="Phone" value={form.phone} onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))} /></Grid>
            <Grid size={6}><TextField select fullWidth label="Role" value={form.role} onChange={(e) => setForm(p => ({ ...p, role: e.target.value }))}>{ROLE_LIST.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}</TextField></Grid>
            <Grid size={6}><TextField select fullWidth label="Department" value={form.department} onChange={(e) => setForm(p => ({ ...p, department: e.target.value }))}>{DEPARTMENTS.map(d => <MenuItem key={d} value={d}>{d}</MenuItem>)}</TextField></Grid>
            <Grid size={6}><TextField select fullWidth label="Branch" value={form.branch} onChange={(e) => setForm(p => ({ ...p, branch: e.target.value }))}>{BRANCHES.map(b => <MenuItem key={b} value={b}>{b}</MenuItem>)}</TextField></Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}><Button onClick={() => setDialogOpen(false)}>Cancel</Button><Button variant="contained" onClick={handleSave}>Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
}
