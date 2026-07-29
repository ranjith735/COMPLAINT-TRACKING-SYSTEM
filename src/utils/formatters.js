import { format, formatDistanceToNow, differenceInSeconds, differenceInMinutes, differenceInHours } from 'date-fns';

// Generate ticket ID: TKT-2026-000001
export const generateTicketId = (sequenceNumber) => {
  const year = new Date().getFullYear();
  const paddedNum = String(sequenceNumber).padStart(6, '0');
  return `TKT-${year}-${paddedNum}`;
};

// Format date to display string
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return format(new Date(dateStr), 'MMM dd, yyyy');
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  return format(new Date(dateStr), 'MMM dd, yyyy HH:mm');
};

export const formatDateTimeFull = (dateStr) => {
  if (!dateStr) return '—';
  return format(new Date(dateStr), 'EEEE, MMMM dd, yyyy \'at\' hh:mm a');
};

export const formatTimeOnly = (dateStr) => {
  if (!dateStr) return '—';
  return format(new Date(dateStr), 'hh:mm a');
};

// Relative time (e.g., "2 hours ago")
export const formatRelativeTime = (dateStr) => {
  if (!dateStr) return '—';
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
};

// Format SLA remaining time
export const formatSLATime = (totalSeconds) => {
  if (totalSeconds <= 0) return 'Overdue';
  
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}d ${remainingHours}h`;
  }
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  
  return `${minutes}m ${seconds}s`;
};

// Calculate SLA percentage remaining
export const calculateSLAPercentage = (remaining, total) => {
  if (total <= 0) return 0;
  const pct = (remaining / total) * 100;
  return Math.max(0, Math.min(100, pct));
};

// Get SLA status based on percentage
export const getSLAStatus = (percentage) => {
  if (percentage <= 0) return 'breached';
  if (percentage <= 25) return 'critical';
  if (percentage <= 50) return 'warning';
  return 'healthy';
};

// Format file size
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 B';
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Format phone number
export const formatPhone = (phone) => {
  if (!phone) return '—';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '??';
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Currency formatter
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Percentage formatter
export const formatPercentage = (value, decimals = 1) => {
  return `${Number(value).toFixed(decimals)}%`;
};

// Duration between two dates in human readable form
export const getDuration = (start, end) => {
  if (!start || !end) return '—';
  const startDate = new Date(start);
  const endDate = new Date(end);
  
  const hours = differenceInHours(endDate, startDate);
  const minutes = differenceInMinutes(endDate, startDate) % 60;
  
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  }
  
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};
