import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Card, CardContent, Typography, Grid, TextField, Button, Avatar,
  Divider, Chip, Paper, useTheme, Select, MenuItem, FormControl, InputLabel,
  IconButton, Drawer, List, ListItem, ListItemText, ListItemAvatar, Dialog,
  DialogTitle, DialogContent, DialogActions, Skeleton, Pagination,
  InputAdornment, Tooltip, Checkbox, FormControlLabel
} from '@mui/material';
import {
  Search, FilterList, Add, AccessTime, Person, Engineering,
  Chat, Close, Assignment, CheckCircle, Warning, TrendingUp, Info, AttachFile,
  Delete, Edit, Download, ArrowBack, CloudUpload, ContactMail, Lock, Archive
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import SLATimer from '../../components/common/SLATimer';
import {
  selectAllComplaints, selectFilteredComplaints, addComplaint, updateComplaint,
  updateComplaintStatus, assignComplaint, addTimelineEntry, deleteComplaint,
  setFilters, resetFilters
} from '../../store/slices/complaintSlice';
import { STATUS, PRIORITY, ROLES, DEPARTMENTS, CATEGORIES, BRANCHES, STATUS_LIST, PRIORITY_LIST, CATEGORY_LIST } from '../../utils/constants';

export default function ComplaintsPage() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const isDark = theme.palette.mode === 'dark';

  const user = useSelector((state) => state.auth.user);
  const isCustomer = user?.role === ROLES.CUSTOMER;
  const isAdmin = user?.role === ROLES.ADMIN;
  const isStaff = [ROLES.ADMIN, ROLES.MANAGER, ROLES.TEAM_LEAD, ROLES.SUPPORT_EXECUTIVE, ROLES.ENGINEER].includes(user?.role);

  const complaints = useSelector(selectFilteredComplaints);

  // States
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);
  const [isRaiseModalOpen, setIsRaiseModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sorting & Pagination
  const [sortOption, setSortOption] = useState('newest');
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  // Mobile View Toggle
  const [isMobileDetailActive, setIsMobileDetailActive] = useState(false);

  // Loading indicator Simulation
  const [isListLoading, setIsListLoading] = useState(false);

  // Attachment upload simulation
  const [selectedFile, setSelectedFile] = useState(null);

  // Milestone 2 States
  const [isPrivateComment, setIsPrivateComment] = useState(false);
  const [resolutionDialogOpen, setResolutionDialogOpen] = useState(false);
  const [resolutionNotesText, setResolutionNotesText] = useState('');
  const [pendingStatusChange, setPendingStatusChange] = useState(null);

  // Global Filter Toolbar States
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filterOverdue, setFilterOverdue] = useState(false);

  // Raise Ticket Form State
  const [newTicket, setNewTicket] = useState({
    subject: '',
    description: '',
    category: 'Hardware Issue',
    subcategory: 'Laptop',
    branch: user?.branch || BRANCHES[0],
    priority: PRIORITY.MEDIUM,
  });

  // Edit Ticket Form State
  const [editTicket, setEditTicket] = useState({
    id: '',
    subject: '',
    description: '',
    category: '',
    priority: '',
  });

  const selectedComplaint = complaints.find(c => c.id === selectedComplaintId) || complaints[0];

  useEffect(() => {
    if (complaints.length > 0 && !selectedComplaintId) {
      setSelectedComplaintId(complaints[0].id);
    }
  }, [complaints, selectedComplaintId]);

  // Handle URL query parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasRaise = params.get('raise') === 'true';
    const statusParam = params.get('status');
    const priorityParam = params.get('priority');
    const overdueParam = params.get('overdue') === 'true';

    if (hasRaise) {
      setIsRaiseModalOpen(true);
    }
    if (statusParam) {
      setFilterStatus(statusParam);
    }
    if (priorityParam) {
      setFilterPriority(priorityParam);
    }
    if (overdueParam) {
      setFilterOverdue(true);
    }

    if (hasRaise || statusParam || priorityParam || overdueParam) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  // Simulate loading on search/filter/sort
  useEffect(() => {
    setIsListLoading(true);
    const timer = setTimeout(() => setIsListLoading(false), 600);
    return () => clearTimeout(timer);
  }, [searchQuery, sortOption, page]);

  const handleSelectComplaint = (id) => {
    setSelectedComplaintId(id);
    setIsMobileDetailActive(true);
  };

  const handleStatusChange = (id, newStatus) => {
    if (newStatus === 'Resolved') {
      setPendingStatusChange({ id, status: newStatus });
      setResolutionNotesText('');
      setResolutionDialogOpen(true);
    } else {
      dispatch(updateComplaintStatus({ id, status: newStatus, actor: user.name }));
      enqueueSnackbar(`Status updated to ${newStatus}`, { variant: 'success' });
    }
  };

  const handleConfirmResolution = () => {
    if (!resolutionNotesText.trim()) {
      enqueueSnackbar('Resolution notes are required to resolve the ticket', { variant: 'error' });
      return;
    }
    dispatch(updateComplaintStatus({ id: pendingStatusChange.id, status: 'Resolved', actor: user.name }));
    dispatch(addTimelineEntry({
      id: pendingStatusChange.id,
      entry: {
        id: `TL-${Date.now()}`,
        type: 'comment',
        message: `Resolution notes: ${resolutionNotesText}`,
        actor: user.name,
        timestamp: new Date().toISOString(),
      }
    }));
    setResolutionDialogOpen(false);
    setResolutionNotesText('');
    setPendingStatusChange(null);
    enqueueSnackbar('Complaint marked as Resolved with notes', { variant: 'success' });
  };

  const handleReopenComplaint = (id) => {
    dispatch(updateComplaintStatus({ id, status: 'Open', actor: user.name }));
    dispatch(addTimelineEntry({
      id,
      entry: {
        id: `TL-${Date.now()}`,
        type: 'status_change',
        message: 'Complaint reopened by customer',
        actor: user.name,
        timestamp: new Date().toISOString(),
      }
    }));
    enqueueSnackbar('Complaint reopened successfully!', { variant: 'warning' });
  };

  const handleArchiveComplaint = (id) => {
    dispatch(updateComplaintStatus({ id, status: 'Archived', actor: user.name }));
    dispatch(addTimelineEntry({
      id,
      entry: {
        id: `TL-${Date.now()}`,
        type: 'status_change',
        message: 'Complaint archived successfully',
        actor: user.name,
        timestamp: new Date().toISOString(),
      }
    }));
    enqueueSnackbar('Complaint archived successfully!', { variant: 'info' });
  };

  const handleAssignToMe = (id) => {
    dispatch(assignComplaint({
      id,
      assignee: { id: user.id, name: user.name },
      actor: user.name
    }));
    enqueueSnackbar('Ticket assigned to you!', { variant: 'success' });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile({
        id: `ATT-${Date.now()}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toISOString(),
      });
      enqueueSnackbar(`File "${file.name}" staged for attachment`, { variant: 'info' });
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() && !selectedFile) return;

    const entryId = `TL-${Date.now()}`;
    const commentAttachments = selectedFile ? [selectedFile] : [];

    dispatch(addTimelineEntry({
      id: selectedComplaint.id,
      entry: {
        id: entryId,
        type: 'comment',
        message: commentText || `Uploaded attachment: ${selectedFile?.name}`,
        actor: user.name,
        timestamp: new Date().toISOString(),
        isPrivate: isPrivateComment,
      }
    }));

    if (selectedFile) {
      // Append file to ticket attachments
      dispatch(updateComplaint({
        id: selectedComplaint.id,
        attachments: [...(selectedComplaint.attachments || []), selectedFile]
      }));
      setSelectedFile(null);
    }

    setCommentText('');
    setIsPrivateComment(false);
    enqueueSnackbar(isPrivateComment ? 'Internal note posted' : 'Comment posted', { variant: 'success' });
  };

  const handleRaiseTicket = (e) => {
    e.preventDefault();
    if (!newTicket.subject.trim() || !newTicket.description.trim()) {
      enqueueSnackbar('Subject and Description are required', { variant: 'error' });
      return;
    }

    const ticketId = `TKT-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date().toISOString();

    const hoursForPriority = {
      [PRIORITY.CRITICAL]: 4,
      [PRIORITY.HIGH]: 8,
      [PRIORITY.MEDIUM]: 24,
      [PRIORITY.LOW]: 48,
    };

    const initialAttachments = selectedFile ? [selectedFile] : [];

    const newComplaint = {
      id: ticketId,
      customerName: user.name,
      customerEmail: user.email,
      customerPhone: user.phone || '9876543220',
      category: newTicket.category,
      subcategory: newTicket.subcategory,
      department: newTicket.category.includes('Billing') ? 'Billing' : 'Technical Support',
      branch: newTicket.branch,
      subject: newTicket.subject,
      description: newTicket.description,
      priority: newTicket.priority,
      status: STATUS.NEW,
      assignedTo: null,
      slaDueDate: new Date(Date.now() + hoursForPriority[newTicket.priority] * 3600000).toISOString(),
      slaHours: hoursForPriority[newTicket.priority],
      slaRemainingSeconds: hoursForPriority[newTicket.priority] * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: initialAttachments,
      timeline: [
        { id: `TL-${Date.now()}`, type: 'created', message: 'Complaint submitted by customer', actor: user.name, timestamp: now },
        { id: `TL-${Date.now() + 1}`, type: 'assigned', message: 'Auto-assigned to support queue', actor: 'System', timestamp: now },
      ],
      createdBy: user.id,
      createdDate: now,
      updatedDate: now,
    };

    dispatch(addComplaint(newComplaint));
    enqueueSnackbar('Ticket raised successfully!', { variant: 'success' });
    setIsRaiseModalOpen(false);
    setSelectedFile(null);
    setNewTicket({
      subject: '',
      description: '',
      category: 'Hardware Issue',
      subcategory: 'Laptop',
      branch: user?.branch || BRANCHES[0],
      priority: PRIORITY.MEDIUM,
    });
    setSelectedComplaintId(ticketId);
  };

  const handleOpenEdit = () => {
    setEditTicket({
      id: selectedComplaint.id,
      subject: selectedComplaint.subject,
      description: selectedComplaint.description,
      category: selectedComplaint.category,
      priority: selectedComplaint.priority,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateTicket = (e) => {
    e.preventDefault();
    dispatch(updateComplaint({
      id: editTicket.id,
      subject: editTicket.subject,
      description: editTicket.description,
      category: editTicket.category,
      priority: editTicket.priority,
    }));

    dispatch(addTimelineEntry({
      id: editTicket.id,
      entry: {
        id: `TL-${Date.now()}`,
        type: 'status_change',
        message: `Complaint metadata updated by support staff`,
        actor: user.name,
      }
    }));

    enqueueSnackbar('Complaint updated successfully!', { variant: 'success' });
    setIsEditModalOpen(false);
  };

  const handleDeleteTicket = () => {
    dispatch(deleteComplaint(selectedComplaint.id));
    enqueueSnackbar('Complaint deleted successfully!', { variant: 'warning' });
    setIsDeleteOpen(false);
    setSelectedComplaintId(null);
    setIsMobileDetailActive(false);
  };

  const handleDeleteAttachment = (fileId) => {
    const updatedAttachments = selectedComplaint.attachments.filter(f => f.id !== fileId);
    dispatch(updateComplaint({
      id: selectedComplaint.id,
      attachments: updatedAttachments
    }));
    enqueueSnackbar('Attachment deleted successfully', { variant: 'success' });
  };

  const getTimelineIcon = (type) => {
    switch (type) {
      case 'created': return <Assignment sx={{ fontSize: 16, color: 'info.main' }} />;
      case 'assigned': return <Engineering sx={{ fontSize: 16, color: 'warning.main' }} />;
      case 'status_change': return <Info sx={{ fontSize: 16, color: 'secondary.main' }} />;
      case 'comment': return <Chat sx={{ fontSize: 16, color: 'primary.main' }} />;
      case 'feedback': return <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />;
      default: return <Info sx={{ fontSize: 16 }} />;
    }
  };

  // Filter complaints list
  let filteredItems = isCustomer
    ? complaints.filter(c => c.customerEmail === user.email)
    : complaints;

  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filteredItems = filteredItems.filter(c => 
      c.id.toLowerCase().includes(query) ||
      c.subject.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query)
    );
  }

  // Apply Global Filter Toolbar states
  if (filterStatus !== 'All') {
    filteredItems = filteredItems.filter(c => c.status === filterStatus);
  }
  if (filterPriority !== 'All') {
    filteredItems = filteredItems.filter(c => c.priority === filterPriority);
  }
  if (filterCategory !== 'All') {
    filteredItems = filteredItems.filter(c => c.category === filterCategory);
  }
  if (filterDepartment !== 'All') {
    filteredItems = filteredItems.filter(c => c.department === filterDepartment);
  }
  if (filterOverdue) {
    filteredItems = filteredItems.filter(c => c.slaRemainingSeconds <= 0 && !['Resolved', 'Closed'].includes(c.status));
  }

  // Sort complaints
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortOption === 'newest') return new Date(b.createdDate) - new Date(a.createdDate);
    if (sortOption === 'oldest') return new Date(a.createdDate) - new Date(b.createdDate);
    if (sortOption === 'priority') {
      const priorityWeights = { [PRIORITY.CRITICAL]: 4, [PRIORITY.HIGH]: 3, [PRIORITY.MEDIUM]: 2, [PRIORITY.LOW]: 1 };
      return priorityWeights[b.priority] - priorityWeights[a.priority];
    }
    if (sortOption === 'sla') return a.slaRemainingSeconds - b.slaRemainingSeconds;
    return 0;
  });

  // Paginated complaints
  const totalPages = Math.ceil(sortedItems.length / itemsPerPage);
  const paginatedItems = sortedItems.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title={isCustomer ? 'Customer Portal' : 'Complaint Queue Management'}
        subtitle={isCustomer ? 'Track your active cases and raise new complaints' : 'View, assign, edit, and resolve customer support complaints'}
        breadcrumbs={[{ label: 'CTMS', path: '/dashboard' }, { label: 'Complaints' }]}
      >
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            variant="outlined"
            onClick={() => enqueueSnackbar('Exporting records... (Simulated)', { variant: 'info' })}
            sx={{ borderRadius: '10px', textTransform: 'none' }}
          >
            Export
          </Button>
          <Button
            variant="outlined"
            onClick={() => enqueueSnackbar('Import dialog opened... (Simulated)', { variant: 'info' })}
            sx={{ borderRadius: '10px', textTransform: 'none' }}
          >
            Import
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setIsRaiseModalOpen(true)}
            sx={{ borderRadius: '10px', textTransform: 'none' }}
          >
            Raise a Complaint
          </Button>
        </Box>
      </PageHeader>

      {/* Global Filter Toolbar */}
      <Card
        sx={{
          mb: 3,
          p: 2,
          borderRadius: '16px',
          boxShadow: 'none',
          border: `1px solid ${theme.palette.divider}`,
          bgcolor: 'background.paper',
        }}
      >
        <Grid container spacing={2} alignItems="center">
          {/* Status Dropdown */}
          <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <FormControl size="small" fullWidth>
              <InputLabel>Status</InputLabel>
              <Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} label="Status" sx={{ borderRadius: '10px' }}>
                <MenuItem value="All">All Statuses</MenuItem>
                {STATUS_LIST.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>

          {/* Priority Dropdown */}
          <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <FormControl size="small" fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} label="Priority" sx={{ borderRadius: '10px' }}>
                <MenuItem value="All">All Priorities</MenuItem>
                {PRIORITY_LIST.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>

          {/* Category Dropdown */}
          <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <FormControl size="small" fullWidth>
              <InputLabel>Category</InputLabel>
              <Select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} label="Category" sx={{ borderRadius: '10px' }}>
                <MenuItem value="All">All Categories</MenuItem>
                {CATEGORY_LIST.map((cat) => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>

          {/* Department Dropdown */}
          <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <FormControl size="small" fullWidth>
              <InputLabel>Department</InputLabel>
              <Select value={filterDepartment} onChange={(e) => setFilterDepartment(e.target.value)} label="Department" sx={{ borderRadius: '10px' }}>
                <MenuItem value="All">All Departments</MenuItem>
                {DEPARTMENTS.map((dept) => <MenuItem key={dept} value={dept}>{dept}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>

          {/* Clear Filters Button */}
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 2.4 }} sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => {
                setFilterStatus('All');
                setFilterPriority('All');
                setFilterCategory('All');
                setFilterDepartment('All');
                setFilterOverdue(false);
                setSearchQuery('');
              }}
              sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}
              startIcon={<Close sx={{ fontSize: 16 }} />}
              fullWidth
            >
              Clear All Filters
            </Button>
          </Grid>
        </Grid>
        {filterOverdue && (
          <Box sx={{ mt: 1.5, display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography variant="caption" color="text.secondary">Active Filters:</Typography>
            <Chip
              label="Overdue SLA Only"
              color="error"
              size="small"
              onDelete={() => setFilterOverdue(false)}
              sx={{ borderRadius: '8px' }}
            />
          </Box>
        )}
      </Card>

      <Grid container spacing={3}>
        {/* Ticket List Panel */}
        <Grid
          size={{ xs: 12, md: 5, lg: 4 }}
          sx={{ display: { xs: isMobileDetailActive ? 'none' : 'block', md: 'block' } }}
        >
          <Card sx={{ height: 'calc(100vh - 240px)', display: 'flex', flexDirection: 'column', borderRadius: '16px' }}>
            <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search subject, description, ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ mb: 2 }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ fontSize: 20, color: 'text.secondary' }} />
                      </InputAdornment>
                    )
                  }
                }}
              />

              <Box sx={{ display: 'flex', gap: 1 }}>
                <FormControl size="small" fullWidth>
                  <InputLabel>Sort By</InputLabel>
                  <Select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    label="Sort By"
                  >
                    <MenuItem value="newest">Newest First</MenuItem>
                    <MenuItem value="oldest">Oldest First</MenuItem>
                    <MenuItem value="priority">Priority: High-Low</MenuItem>
                    <MenuItem value="sla">SLA Deadline</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>

            {/* List Body */}
            <Box sx={{ flex: 1, overflowY: 'auto', p: 1.5 }}>
              {isListLoading ? (
                // Skeletons
                Array(3).fill(0).map((_, i) => (
                  <Box key={i} sx={{ p: 2, mb: 1.5, borderRadius: '12px', border: `1px solid ${theme.palette.divider}` }}>
                    <Skeleton width="40%" height={20} sx={{ mb: 1 }} />
                    <Skeleton width="90%" height={16} sx={{ mb: 1.5 }} />
                    <Skeleton width="60%" height={14} />
                  </Box>
                ))
              ) : paginatedItems.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textCenter: 'center', py: 4, textAlign: 'center' }}>
                  No complaints found
                </Typography>
              ) : (
                paginatedItems.map((complaint) => {
                  const isSelected = complaint.id === selectedComplaintId;
                  return (
                    <Paper
                      key={complaint.id}
                      elevation={0}
                      onClick={() => handleSelectComplaint(complaint.id)}
                      sx={{
                        p: 2,
                        mb: 1.5,
                        borderRadius: '12px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        border: `1.5px solid ${isSelected ? theme.palette.primary.main : theme.palette.divider}`,
                        bgcolor: isSelected ? (isDark ? '#6366f112' : '#6366f108') : 'background.paper',
                        '&:hover': {
                          border: `1.5px solid ${theme.palette.primary.main}`,
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                          {complaint.id}
                        </Typography>
                        <PriorityBadge priority={complaint.priority} size="small" />
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.85rem' }} noWrap>
                        {complaint.subject}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                        Category: {complaint.category} • {complaint.subcategory}
                      </Typography>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <StatusBadge status={complaint.status} />
                        {![STATUS.RESOLVED, STATUS.CLOSED].includes(complaint.status) && (
                          <SLATimer remainingSeconds={complaint.slaRemainingSeconds} totalSeconds={complaint.slaHours * 3600} size="small" />
                        )}
                      </Box>
                    </Paper>
                  );
                })
              )}
            </Box>

            {/* Pagination footer */}
            {totalPages > 1 && (
              <Box sx={{ p: 2, display: 'flex', justifyContent: 'center', borderTop: `1px solid ${theme.palette.divider}` }}>
                <Pagination count={totalPages} page={page} onChange={(_, val) => setPage(val)} size="small" />
              </Box>
            )}
          </Card>
        </Grid>

        {/* Ticket Details Panel */}
        <Grid
          size={{ xs: 12, md: 7, lg: 8 }}
          sx={{ display: { xs: isMobileDetailActive ? 'block' : 'none', md: 'block' } }}
        >
          <AnimatePresence mode="wait">
            {selectedComplaint ? (
              <motion.div
                key={selectedComplaint.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card sx={{ height: 'calc(100vh - 240px)', display: 'flex', flexDirection: 'column', borderRadius: '16px' }}>
                  {/* Detail Header */}
                  <Box sx={{ p: 2.5, borderBottom: `1px solid ${theme.palette.divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {/* Back button for mobile */}
                      <IconButton
                        onClick={() => setIsMobileDetailActive(false)}
                        sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }}
                      >
                        <ArrowBack />
                      </IconButton>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>{selectedComplaint.id}</Typography>
                          <StatusBadge status={selectedComplaint.status} />
                          <PriorityBadge priority={selectedComplaint.priority} />
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          Raised by {selectedComplaint.customerName} on {new Date(selectedComplaint.createdDate).toLocaleString()}
                        </Typography>
                      </Box>
                    </Box>

                     {/* Quick Staff Actions / Edit Actions */}
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                      {/* Reopen Action (Customer & Staff allowed for Resolved/Closed tickets) */}
                      {(selectedComplaint.status === 'Resolved' || selectedComplaint.status === 'Closed') && (
                        <Button
                          variant="contained"
                          color="warning"
                          size="small"
                          onClick={() => handleReopenComplaint(selectedComplaint.id)}
                          startIcon={<TrendingUp />}
                          sx={{ borderRadius: '8px' }}
                        >
                          Reopen
                        </Button>
                      )}

                      {/* Archive Action (Admin/Manager allowed for Closed tickets) */}
                      {selectedComplaint.status === 'Closed' && (isAdmin || user.role === 'Manager') && (
                        <Button
                          variant="contained"
                          color="inherit"
                          size="small"
                          onClick={() => handleArchiveComplaint(selectedComplaint.id)}
                          startIcon={<Archive />}
                          sx={{ borderRadius: '8px', bgcolor: 'action.disabledBackground' }}
                        >
                          Archive
                        </Button>
                      )}

                      {isStaff && selectedComplaint.status !== 'Archived' && (
                        <>
                          <IconButton onClick={handleOpenEdit} color="primary" size="small" title="Edit ticket details">
                            <Edit />
                          </IconButton>
                          {isAdmin && (
                            <IconButton onClick={() => setIsDeleteOpen(true)} color="error" size="small" title="Delete ticket">
                              <Delete />
                            </IconButton>
                          )}
                        </>
                      )}

                      {isStaff && selectedComplaint.status !== 'Archived' && (
                        <>
                          {!selectedComplaint.assignedTo && (
                            <Button
                              variant="outlined"
                              size="small"
                              onClick={() => handleAssignToMe(selectedComplaint.id)}
                              startIcon={<Engineering />}
                              sx={{ borderRadius: '8px' }}
                            >
                              Assign to Me
                            </Button>
                          )}
                          <FormControl size="small" sx={{ minWidth: 140 }}>
                            <InputLabel>Status</InputLabel>
                            <Select
                              value={selectedComplaint.status}
                              onChange={(e) => handleStatusChange(selectedComplaint.id, e.target.value)}
                              label="Status"
                            >
                              {Object.values(STATUS).map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                            </Select>
                          </FormControl>
                        </>
                      )}
                    </Box>
                  </Box>

                  {/* Scrollable Content */}
                  <Box sx={{ flex: 1, overflowY: 'auto', p: 3 }}>
                    <Grid container spacing={3}>
                      {/* Left: Detail description */}
                      <Grid size={{ xs: 12, lg: 8 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Subject</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 3 }}>{selectedComplaint.subject}</Typography>

                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Description</Typography>
                        <Paper
                          variant="outlined"
                          sx={{
                            p: 2.5,
                            mb: 4,
                            borderRadius: '12px',
                            bgcolor: isDark ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)',
                            border: `1px solid ${theme.palette.divider}`
                          }}
                        >
                          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                            {selectedComplaint.description}
                          </Typography>
                        </Paper>

                        {/* Attachments Section */}
                        {selectedComplaint.attachments && selectedComplaint.attachments.length > 0 && (
                          <Box sx={{ mb: 4 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                              Attachments ({selectedComplaint.attachments.length})
                            </Typography>
                            <Grid container spacing={2}>
                              {selectedComplaint.attachments.map((file) => (
                                <Grid size={{ xs: 12, sm: 6 }} key={file.id}>
                                  <Paper
                                    variant="outlined"
                                    sx={{
                                      p: 1.5,
                                      borderRadius: '12px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      bgcolor: 'background.paper',
                                    }}
                                  >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, overflow: 'hidden' }}>
                                      <AttachFile color="primary" />
                                      <Box sx={{ overflow: 'hidden' }}>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                                          {file.name}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                          {(file.size / 1024).toFixed(0)} KB
                                        </Typography>
                                      </Box>
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                                      <IconButton
                                        size="small"
                                        onClick={() => enqueueSnackbar(`Viewing ${file.name}... (Simulated)`, { variant: 'info' })}
                                        title="View attachment"
                                      >
                                        <Info sx={{ fontSize: 18 }} />
                                      </IconButton>
                                      <IconButton
                                        size="small"
                                        onClick={() => enqueueSnackbar(`Downloading ${file.name}... (Simulated)`, { variant: 'success' })}
                                        title="Download attachment"
                                      >
                                        <Download sx={{ fontSize: 18 }} />
                                      </IconButton>
                                      <IconButton
                                        size="small"
                                        color="error"
                                        onClick={() => handleDeleteAttachment(file.id)}
                                        title="Delete attachment"
                                      >
                                        <Delete sx={{ fontSize: 18 }} />
                                      </IconButton>
                                    </Box>
                                  </Paper>
                                </Grid>
                              ))}
                            </Grid>
                          </Box>
                        )}

                        {/* Timeline / Conversation section */}
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Case Timeline & Comments</Typography>
                        
                        <List sx={{ p: 0, mb: 3 }}>
                          {selectedComplaint.timeline.filter(entry => !entry.isPrivate || user.role !== 'Customer').map((entry) => (
                            <ListItem key={entry.id} sx={{ px: 0, py: 1.5, borderBottom: `1px solid ${theme.palette.divider}` }}>
                              <ListItemAvatar sx={{ minWidth: 40 }}>
                                <Avatar sx={{ width: 32, height: 32, fontSize: '0.75rem', bgcolor: entry.type === 'comment' ? (entry.isPrivate ? 'error.main' : 'primary.main') : 'action.selected' }}>
                                  {entry.isPrivate ? <Lock sx={{ fontSize: 16 }} /> : getTimelineIcon(entry.type)}
                                </Avatar>
                              </ListItemAvatar>
                              <ListItemText
                                primary={
                                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="body2" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                      {entry.actor}
                                      {entry.isPrivate && (
                                        <Chip
                                          label="Internal Note"
                                          size="small"
                                          color="error"
                                          variant="outlined"
                                          sx={{ height: 18, fontSize: '0.6rem', fontWeight: 700 }}
                                          icon={<Lock sx={{ fontSize: '10px !important' }} />}
                                        />
                                      )}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {new Date(entry.timestamp).toLocaleTimeString()}
                                    </Typography>
                                  </Box>
                                }
                                secondary={
                                  <Typography variant="body2" sx={{ mt: 0.5, color: entry.type === 'comment' ? 'text.primary' : 'text.secondary', fontSize: '0.8rem' }}>
                                    {entry.message}
                                  </Typography>
                                }
                              />
                            </ListItem>
                          ))}
                        </List>

                        {/* Add Comment Input */}
                        <form onSubmit={handleAddComment}>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            {user.role !== 'Customer' && (
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    checked={isPrivateComment}
                                    onChange={(e) => setIsPrivateComment(e.target.checked)}
                                    color="error"
                                    size="small"
                                  />
                                }
                                label={
                                  <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <Lock sx={{ fontSize: 12, color: 'error.main' }} /> Mark as private internal note (visible only to team)
                                  </Typography>
                                }
                                sx={{ mb: 0.5 }}
                              />
                            )}

                            <Box sx={{ display: 'flex', gap: 1.5 }}>
                              <TextField
                                fullWidth
                                size="small"
                                placeholder={isPrivateComment ? "Type a private internal note..." : "Type a comment or message..."}
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                              />
                              <Button
                                type="submit"
                                variant="contained"
                                endIcon={<Chat />}
                                color={isPrivateComment ? 'error' : 'primary'}
                                sx={{ borderRadius: '8px' }}
                              >
                                Send
                              </Button>
                            </Box>
                            
                            {/* File Upload Attachment Selector */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Button
                                component="label"
                                variant="outlined"
                                size="small"
                                startIcon={<CloudUpload />}
                                sx={{ borderRadius: '8px' }}
                              >
                                Attach File
                                <input type="file" hidden onChange={handleFileChange} />
                              </Button>
                              {selectedFile && (
                                <Chip
                                  label={`${selectedFile.name} (${(selectedFile.size / 1024).toFixed(0)} KB)`}
                                  onDelete={() => setSelectedFile(null)}
                                  size="small"
                                  color="primary"
                                  variant="outlined"
                                />
                              )}
                            </Box>
                          </Box>
                        </form>
                      </Grid>

                      {/* Right: metadata sidebar */}
                      <Grid size={{ xs: 12, lg: 4 }}>
                        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: '12px', mb: 3 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Ticket Metadata</Typography>
                          
                          <Box sx={{ mb: 2 }}>
                            <Typography variant="caption" color="text.secondary">Category</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedComplaint.category}</Typography>
                          </Box>
                          <Box sx={{ mb: 2 }}>
                            <Typography variant="caption" color="text.secondary">Subcategory</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedComplaint.subcategory}</Typography>
                          </Box>
                          <Box sx={{ mb: 2 }}>
                            <Typography variant="caption" color="text.secondary">Location Branch</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedComplaint.branch}</Typography>
                          </Box>
                          <Box sx={{ mb: 2 }}>
                            <Typography variant="caption" color="text.secondary">Assignee</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {selectedComplaint.assignedTo?.name || 'Unassigned'}
                            </Typography>
                          </Box>
                          <Box sx={{ mb: 2 }}>
                            <Typography variant="caption" color="text.secondary">Department</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedComplaint.department || 'N/A'}</Typography>
                          </Box>
                        </Paper>

                        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: '12px' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <ContactMail sx={{ color: 'primary.main' }} />
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Customer Details</Typography>
                          </Box>
                          <Divider sx={{ mb: 2 }} />

                          <Box sx={{ mb: 1.5 }}>
                            <Typography variant="caption" color="text.secondary">Name</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedComplaint.customerName}</Typography>
                          </Box>
                          <Box sx={{ mb: 1.5 }}>
                            <Typography variant="caption" color="text.secondary">Email Address</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedComplaint.customerEmail}</Typography>
                          </Box>
                          <Box>
                            <Typography variant="caption" color="text.secondary">Phone Number</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedComplaint.customerPhone}</Typography>
                          </Box>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Box>
                </Card>
              </motion.div>
            ) : (
              <Card sx={{ height: 'calc(100vh - 240px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="body1" color="text.secondary">Select a ticket to view details</Typography>
              </Card>
            )}
          </AnimatePresence>
        </Grid>
      </Grid>

      {/* Raise Ticket modal popup Dialog */}
      <Dialog
        open={isRaiseModalOpen}
        onClose={() => setIsRaiseModalOpen(false)}
        slotProps={{
          paper: { sx: { width: 520, p: 3, borderRadius: '16px' } }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Raise a Complaint</Typography>
          <IconButton onClick={() => setIsRaiseModalOpen(false)}>
            <Close />
          </IconButton>
        </Box>

        <form onSubmit={handleRaiseTicket}>
          <TextField
            fullWidth
            label="Subject"
            placeholder="Briefly state the issue..."
            value={newTicket.subject}
            onChange={(e) => setNewTicket(prev => ({ ...prev, subject: e.target.value }))}
            sx={{ mb: 2.5 }}
            required
          />

          <FormControl fullWidth sx={{ mb: 2.5 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={newTicket.category}
              onChange={(e) => setNewTicket(prev => ({ ...prev, category: e.target.value }))}
              label="Category"
            >
              {Object.keys(CATEGORIES).map(cat => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2.5 }}>
            <InputLabel>Branch Office</InputLabel>
            <Select
              value={newTicket.branch}
              onChange={(e) => setNewTicket(prev => ({ ...prev, branch: e.target.value }))}
              label="Branch Office"
            >
              {BRANCHES.map(br => <MenuItem key={br} value={br}>{br}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2.5 }}>
            <InputLabel>Priority</InputLabel>
            <Select
              value={newTicket.priority}
              onChange={(e) => setNewTicket(prev => ({ ...prev, priority: e.target.value }))}
              label="Priority"
            >
              {Object.values(PRIORITY).map(p => <MenuItem key={p} value={p}>{p}</MenuItem>)}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Details & Description"
            placeholder="Please detail your problem..."
            value={newTicket.description}
            onChange={(e) => setNewTicket(prev => ({ ...prev, description: e.target.value }))}
            sx={{ mb: 2.5 }}
            required
          />

          {/* Raise Modal Attachment input */}
          <Box sx={{ mb: 3 }}>
            <Button
              component="label"
              variant="outlined"
              size="small"
              startIcon={<CloudUpload />}
              sx={{ borderRadius: '8px', mb: 1 }}
            >
              Upload Attachment
              <input type="file" hidden onChange={handleFileChange} />
            </Button>
            {selectedFile && (
              <Chip
                label={`${selectedFile.name} (${(selectedFile.size / 1024).toFixed(0)} KB)`}
                onDelete={() => setSelectedFile(null)}
                size="small"
                color="primary"
                sx={{ display: 'flex', width: 'fit-content' }}
              />
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" fullWidth onClick={() => setIsRaiseModalOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ borderRadius: '10px' }}
            >
              Submit Complaint
            </Button>
          </Box>
        </form>
      </Dialog>

      {/* Edit Ticket dialog */}
      <Dialog open={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 700 }}>Edit Complaint Details</DialogTitle>
        <form onSubmit={handleUpdateTicket}>
          <DialogContent>
            <TextField
              fullWidth
              label="Subject"
              value={editTicket.subject}
              onChange={(e) => setEditTicket(prev => ({ ...prev, subject: e.target.value }))}
              sx={{ mb: 2.5 }}
              required
            />
            <FormControl fullWidth sx={{ mb: 2.5 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={editTicket.category}
                onChange={(e) => setEditTicket(prev => ({ ...prev, category: e.target.value }))}
                label="Category"
              >
                {Object.keys(CATEGORIES).map(cat => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl fullWidth sx={{ mb: 2.5 }}>
              <InputLabel>Priority</InputLabel>
              <Select
                value={editTicket.priority}
                onChange={(e) => setEditTicket(prev => ({ ...prev, priority: e.target.value }))}
                label="Priority"
              >
                {Object.values(PRIORITY).map(p => <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Description"
              value={editTicket.description}
              onChange={(e) => setEditTicket(prev => ({ ...prev, description: e.target.value }))}
              required
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ borderRadius: '8px' }}>Save Changes</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Ticket Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onClose={() => setIsDeleteOpen(false)}>
        <DialogTitle sx={{ fontWeight: 700 }}>Delete Complaint</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            Are you sure you want to permanently delete this complaint ticket? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteTicket} color="error" variant="contained" sx={{ borderRadius: '8px' }}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Resolution Notes Dialog */}
      <Dialog open={resolutionDialogOpen} onClose={() => { setResolutionDialogOpen(false); setPendingStatusChange(null); }} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Enter Resolution Notes</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
            Please document the details and steps taken to resolve this complaint before marking it as Resolved.
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Type resolution steps or solution details here..."
            value={resolutionNotesText}
            onChange={(e) => setResolutionNotesText(e.target.value)}
            required
            autoFocus
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => { setResolutionDialogOpen(false); setPendingStatusChange(null); }}>Cancel</Button>
          <Button onClick={handleConfirmResolution} variant="contained" color="success" sx={{ borderRadius: '8px' }}>
            Confirm Resolution
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
