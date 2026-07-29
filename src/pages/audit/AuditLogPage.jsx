import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Box, Card, CardContent, Typography, TextField, InputAdornment, Chip, MenuItem, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Search, History } from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import { formatDateTime } from '../../utils/formatters';

const actionColors = {
  LOGIN: '#10b981', LOGOUT: '#6b7280', TICKET_CREATE: '#6366f1', TICKET_UPDATE: '#f59e0b',
  TICKET_ASSIGN: '#8b5cf6', STATUS_CHANGE: '#3b82f6', TICKET_DELETE: '#ef4444',
  USER_CREATE: '#ec4899', SETTINGS_UPDATE: '#f97316',
};

export default function AuditLogPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const auditLogs = useSelector(state => state.settings.auditLogs);
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('');

  const filtered = auditLogs.filter(log => {
    if (search && !log.user.toLowerCase().includes(search.toLowerCase()) && !log.details.toLowerCase().includes(search.toLowerCase())) return false;
    if (actionFilter && log.action !== actionFilter) return false;
    return true;
  });

  const uniqueActions = [...new Set(auditLogs.map(l => l.action))];

  const columns = [
    { field: 'timestamp', headerName: 'Timestamp', width: 180, renderCell: (p) => <Typography variant="caption">{formatDateTime(p.value)}</Typography> },
    { field: 'action', headerName: 'Action', width: 140,
      renderCell: (p) => <Chip label={p.value} size="small" sx={{ bgcolor: `${actionColors[p.value] || '#6366f1'}15`, color: actionColors[p.value] || '#6366f1', fontWeight: 600, fontSize: '0.65rem' }} />
    },
    { field: 'user', headerName: 'User', width: 160, renderCell: (p) => <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '0.82rem' }}>{p.value}</Typography> },
    { field: 'role', headerName: 'Role', width: 130, renderCell: (p) => <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{p.value}</Typography> },
    { field: 'details', headerName: 'Details', flex: 1, minWidth: 250, renderCell: (p) => <Typography variant="body2" sx={{ fontSize: '0.8rem' }} noWrap>{p.value}</Typography> },
    { field: 'ipAddress', headerName: 'IP Address', width: 140, renderCell: (p) => <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>{p.value}</Typography> },
    { field: 'browser', headerName: 'Browser', width: 120, renderCell: (p) => <Typography variant="caption">{p.value}</Typography> },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader title="Audit Logs" subtitle={`${auditLogs.length} events recorded`}
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Audit Logs' }]} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', gap: 1.5, mb: 2, flexWrap: 'wrap' }}>
              <TextField placeholder="Search by user or details..." value={search} onChange={(e) => setSearch(e.target.value)} sx={{ flex: 1, minWidth: 250 }}
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 18 }} /></InputAdornment>
                  }
                }} />
              <TextField select label="Action" value={actionFilter} onChange={(e) => setActionFilter(e.target.value)} sx={{ minWidth: 160 }}>
                <MenuItem value="">All Actions</MenuItem>
                {uniqueActions.map(a => <MenuItem key={a} value={a}>{a}</MenuItem>)}
              </TextField>
            </Box>
            <DataGrid rows={filtered} columns={columns} pageSizeOptions={[10, 25, 50]}
              initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
              autoHeight disableRowSelectionOnClick sx={{ border: 'none' }} />
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
}
