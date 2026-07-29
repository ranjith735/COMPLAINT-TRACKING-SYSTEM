// ============================================================
// CTMS Constants
// ============================================================

export const APP_NAME = 'CTMS';
export const APP_FULL_NAME = 'Complaint Tracking & Customer Experience Management System';

// Ticket ID format: TKT-YYYY-NNNNNN
export const TICKET_PREFIX = 'TKT';

// ============================================================
// ROLES
// ============================================================
export const ROLES = {
  ADMIN: 'Admin',
  CUSTOMER: 'Customer',
  SUPPORT_EXECUTIVE: 'Support Executive',
  TEAM_LEAD: 'Team Lead',
  ENGINEER: 'Engineer',
  MANAGER: 'Manager',
};

export const ROLE_LIST = Object.values(ROLES);

// ============================================================
// COMPLAINT STATUSES (Workflow)
// ============================================================
export const STATUS = {
  NEW: 'Open',
  OPEN: 'Open',
  ASSIGNED: 'Assigned',
  ACCEPTED: 'In Progress',
  IN_PROGRESS: 'In Progress',
  WAITING_FOR_CUSTOMER: 'Pending',
  PENDING: 'Pending',
  ON_HOLD: 'On Hold',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
  REJECTED: 'Open',
  REOPEN: 'Open',
  ESCALATED: 'In Progress',
  ARCHIVED: 'Archived',
};

export const STATUS_LIST = [
  'Open',
  'Assigned',
  'In Progress',
  'Pending',
  'On Hold',
  'Resolved',
  'Closed',
  'Archived',
];

// Status flow transitions (what statuses can transition to what)
export const STATUS_TRANSITIONS = {
  'Open': ['Assigned', 'In Progress', 'On Hold'],
  'Assigned': ['In Progress', 'On Hold', 'Resolved'],
  'In Progress': ['Pending', 'On Hold', 'Resolved'],
  'Pending': ['In Progress', 'Resolved'],
  'On Hold': ['In Progress', 'Resolved'],
  'Resolved': ['Closed', 'Open'],
  'Closed': ['Archived', 'Open'],
  'Archived': [],
};

// Status colors
export const STATUS_COLORS = {
  'Open': '#6366f1',
  'Assigned': '#8b5cf6',
  'In Progress': '#0ea5e9',
  'Pending': '#f59e0b',
  'On Hold': '#f43f5e',
  'Resolved': '#10b981',
  'Closed': '#64748b',
  'Archived': '#94a3b8',
};

// ============================================================
// PRIORITIES
// ============================================================
export const PRIORITY = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical',
};

export const PRIORITY_LIST = Object.values(PRIORITY);

export const PRIORITY_COLORS = {
  [PRIORITY.LOW]: '#10b981',
  [PRIORITY.MEDIUM]: '#f59e0b',
  [PRIORITY.HIGH]: '#f97316',
  [PRIORITY.CRITICAL]: '#ef4444',
};

// SLA durations in hours
export const SLA_DEFAULTS = {
  [PRIORITY.CRITICAL]: 4,
  [PRIORITY.HIGH]: 8,
  [PRIORITY.MEDIUM]: 24,
  [PRIORITY.LOW]: 72,
};

// ============================================================
// DEPARTMENTS
// ============================================================
export const DEPARTMENTS = [
  'Technical Support',
  'Billing',
  'Finance',
  'Accounts',
  'IT',
  'HR',
  'Administration',
  'Customer Care',
  'Operations',
  'Infrastructure',
];

// ============================================================
// CATEGORIES & SUBCATEGORIES
// ============================================================
export const CATEGORIES = {
  'Hardware Issue': ['Laptop', 'Desktop', 'Printer', 'Network Device', 'Server', 'Other'],
  'Software Issue': ['OS', 'Application', 'Database', 'Email', 'Browser', 'Other'],
  'Network Issue': ['Connectivity', 'VPN', 'WiFi', 'Firewall', 'DNS', 'Other'],
  'Billing Issue': ['Invoice Error', 'Duplicate Charge', 'Refund Request', 'Payment Failed', 'Subscription', 'Other'],
  'Account Issue': ['Login Problem', 'Password Reset', 'Profile Update', 'Access Permission', 'Account Lock', 'Other'],
  'Service Request': ['New Setup', 'Configuration', 'Data Migration', 'Training', 'Documentation', 'Other'],
  'Performance Issue': ['Slow System', 'High Latency', 'Timeout', 'Memory Leak', 'CPU Spike', 'Other'],
  'Security Issue': ['Data Breach', 'Unauthorized Access', 'Malware', 'Phishing', 'Vulnerability', 'Other'],
  'General Inquiry': ['Product Info', 'Feature Request', 'Feedback', 'Pricing', 'Partnership', 'Other'],
};

export const CATEGORY_LIST = Object.keys(CATEGORIES);

// ============================================================
// BRANCHES
// ============================================================
export const BRANCHES = [
  'Head Office - Mumbai',
  'Branch - Bangalore',
  'Branch - Delhi',
  'Branch - Chennai',
  'Branch - Hyderabad',
  'Branch - Pune',
  'Branch - Singapore',
  'Branch - Tokyo',
  'Branch - London',
  'Branch - Frankfurt',
  'Branch - New York',
  'Branch - San Francisco',
  'Branch - Sydney',
];

// ============================================================
// ASSIGNMENT TYPES
// ============================================================
export const ASSIGNMENT_TYPES = {
  AUTOMATIC: 'Automatic',
  ROUND_ROBIN: 'Round Robin',
  MANUAL: 'Manual',
  DEPARTMENT_BASED: 'Department Based',
  SKILL_BASED: 'Skill Based',
};

// ============================================================
// ESCALATION LEVELS (default config)
// ============================================================
export const ESCALATION_DEFAULTS = [
  { level: 1, duration: 30, unit: 'minutes', notifyRole: 'Assigned Employee', label: 'Notify Assigned Employee' },
  { level: 2, duration: 1, unit: 'hours', notifyRole: 'Team Lead', label: 'Notify Team Lead' },
  { level: 3, duration: 2, unit: 'hours', notifyRole: 'Manager', label: 'Notify Manager' },
  { level: 4, duration: 4, unit: 'hours', notifyRole: 'Admin', label: 'Notify Admin' },
];

// ============================================================
// NOTIFICATION EVENTS
// ============================================================
export const NOTIFICATION_EVENTS = [
  'Ticket Created',
  'Ticket Assigned',
  'Ticket Updated',
  'Ticket Escalated',
  'SLA Warning',
  'Ticket Closed',
];

// ============================================================
// FEEDBACK OPTIONS
// ============================================================
export const SATISFACTION_OPTIONS = ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied'];

// ============================================================
// TABLE DEFAULTS
// ============================================================
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
export const DEFAULT_PAGE_SIZE = 25;

// ============================================================
// SIDEBAR NAVIGATION
// ============================================================
export const getNavItems = (role) => {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: 'Dashboard', path: '/dashboard', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.TEAM_LEAD, ROLES.SUPPORT_EXECUTIVE, ROLES.ENGINEER, ROLES.CUSTOMER] },
    { id: 'complaints', label: 'Complaints/Tickets', icon: 'ListAlt', path: '/complaints', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.TEAM_LEAD, ROLES.SUPPORT_EXECUTIVE, ROLES.ENGINEER, ROLES.CUSTOMER] },
    { id: 'chat', label: 'Chat Support', icon: 'Chat', path: '/chat', roles: [ROLES.ADMIN, ROLES.SUPPORT_EXECUTIVE, ROLES.CUSTOMER, ROLES.TEAM_LEAD] },
    { id: 'knowledge', label: 'Knowledge Base', icon: 'MenuBook', path: '/knowledge', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.TEAM_LEAD, ROLES.SUPPORT_EXECUTIVE, ROLES.ENGINEER, ROLES.CUSTOMER] },
    {
      id: 'admin', label: 'Administration', icon: 'AdminPanelSettings', roles: [ROLES.ADMIN],
      children: [
        { id: 'users', label: 'User Management', icon: 'People', path: '/admin/users' },
        { id: 'departments', label: 'Departments', icon: 'Business', path: '/admin/departments' },
        { id: 'categories', label: 'Categories', icon: 'Category', path: '/admin/categories' },
        { id: 'rules', label: 'Rules Engine', icon: 'Rule', path: '/admin/rules' },
        { id: 'workflow', label: 'Workflow Builder', icon: 'AccountTree', path: '/admin/workflow' },
        { id: 'sla-rules', label: 'SLA Rules', icon: 'Timer', path: '/admin/sla-rules' },
        { id: 'escalation-rules', label: 'Escalation Rules', icon: 'TrendingUp', path: '/admin/escalation-rules' },
        { id: 'branches', label: 'Branches', icon: 'LocationOn', path: '/admin/branches' },
        { id: 'settings-admin', label: 'System Settings', icon: 'Settings', path: '/admin/settings' },
      ]
    },
    { id: 'reports', label: 'Reports', icon: 'Assessment', path: '/reports', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.TEAM_LEAD] },
    { id: 'analytics', label: 'Analytics', icon: 'Analytics', path: '/analytics', roles: [ROLES.ADMIN, ROLES.MANAGER] },
    { id: 'audit-logs', label: 'Audit Logs', icon: 'History', path: '/audit-logs', roles: [ROLES.ADMIN] },
  ];

  return items.filter(item => !item.roles || item.roles.includes(role));
};
