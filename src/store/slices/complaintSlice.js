import { createSlice, createSelector } from '@reduxjs/toolkit';
import { STATUS, PRIORITY } from '../../utils/constants';
import { generateTicketId } from '../../utils/formatters';

// Generate comprehensive mock complaint data
const generateMockComplaints = () => {
  const now = Date.now();
  const hour = 3600000;
  const day = 86400000;

  return [
    {
      id: 'TKT-2026-000001',
      customerName: 'Priya Sharma',
      customerEmail: 'priya@customer.com',
      customerPhone: '9876543220',
      category: 'Hardware Issue',
      subcategory: 'Laptop',
      department: 'Technical Support',
      branch: 'Head Office - Mumbai',
      subject: 'Laptop screen flickering intermittently during video calls',
      description: 'My Dell Latitude 5520 laptop screen has been flickering constantly during video calls on Teams and Zoom. The issue started 3 days ago after a Windows update. The flickering makes it impossible to conduct meetings. I have tried updating display drivers but the issue persists.',
      priority: PRIORITY.HIGH,
      status: STATUS.IN_PROGRESS,
      assignedTo: { id: 'USR-005', name: 'Vikram Singh' },
      slaDueDate: new Date(now + 4 * hour).toISOString(),
      slaHours: 8,
      slaRemainingSeconds: 4 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [
        { id: 'ATT-001', name: 'screen_flicker_video.mp4', size: 15728640, type: 'video/mp4', uploadedAt: new Date(now - 2 * hour).toISOString() },
        { id: 'ATT-002', name: 'driver_screenshot.png', size: 524288, type: 'image/png', uploadedAt: new Date(now - 2 * hour).toISOString() },
      ],
      timeline: [
        { id: 'TL-001', type: 'created', message: 'Complaint submitted by customer', actor: 'Priya Sharma', timestamp: new Date(now - 6 * hour).toISOString() },
        { id: 'TL-002', type: 'assigned', message: 'Auto-assigned to Technical Support department', actor: 'System', timestamp: new Date(now - 6 * hour + 30000).toISOString() },
        { id: 'TL-003', type: 'status_change', message: 'Status changed to Assigned', actor: 'System', timestamp: new Date(now - 6 * hour + 30000).toISOString() },
        { id: 'TL-004', type: 'assigned', message: 'Assigned to Vikram Singh', actor: 'Sneha Reddy', timestamp: new Date(now - 5 * hour).toISOString() },
        { id: 'TL-005', type: 'status_change', message: 'Status changed to Accepted', actor: 'Vikram Singh', timestamp: new Date(now - 4.5 * hour).toISOString() },
        { id: 'TL-006', type: 'comment', message: 'Hi Priya, I am looking into your laptop screen flickering issue. Could you please confirm if the issue occurs only during video calls or at other times too?', actor: 'Vikram Singh', timestamp: new Date(now - 4 * hour).toISOString() },
        { id: 'TL-007', type: 'status_change', message: 'Status changed to In Progress', actor: 'Vikram Singh', timestamp: new Date(now - 3 * hour).toISOString() },
        { id: 'TL-008', type: 'comment', message: 'It happens mostly during video calls, but sometimes when watching videos too. Regular browsing seems fine.', actor: 'Priya Sharma', timestamp: new Date(now - 2 * hour).toISOString() },
      ],
      createdBy: 'USR-010',
      createdDate: new Date(now - 6 * hour).toISOString(),
      updatedDate: new Date(now - 2 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000002',
      customerName: 'Rahul Verma',
      customerEmail: 'rahul.verma@email.com',
      customerPhone: '9876543221',
      category: 'Billing Issue',
      subcategory: 'Duplicate Charge',
      department: 'Billing',
      branch: 'Branch - Delhi',
      subject: 'Double charged for monthly subscription - Invoice #INV-8847',
      description: 'I was charged twice for my Enterprise subscription this month. Two deductions of ₹15,000 each appeared on my credit card statement dated July 15, 2026. Please refund the duplicate charge immediately.',
      priority: PRIORITY.CRITICAL,
      status: STATUS.ESCALATED,
      assignedTo: { id: 'USR-002', name: 'Ananya Desai' },
      slaDueDate: new Date(now - 1 * hour).toISOString(),
      slaHours: 4,
      slaRemainingSeconds: -3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [
        { id: 'ATT-003', name: 'bank_statement.pdf', size: 2097152, type: 'application/pdf', uploadedAt: new Date(now - 8 * hour).toISOString() },
      ],
      timeline: [
        { id: 'TL-009', type: 'created', message: 'Complaint submitted by customer', actor: 'Rahul Verma', timestamp: new Date(now - 10 * hour).toISOString() },
        { id: 'TL-010', type: 'assigned', message: 'Auto-assigned to Billing department', actor: 'System', timestamp: new Date(now - 10 * hour + 30000).toISOString() },
        { id: 'TL-011', type: 'status_change', message: 'Status changed to Assigned', actor: 'System', timestamp: new Date(now - 10 * hour + 30000).toISOString() },
        { id: 'TL-012', type: 'sla_warning', message: 'SLA breach warning - Less than 25% time remaining', actor: 'System', timestamp: new Date(now - 6 * hour).toISOString() },
        { id: 'TL-013', type: 'escalation', message: 'Ticket escalated to Manager due to SLA breach', actor: 'System', timestamp: new Date(now - 1 * hour).toISOString() },
        { id: 'TL-014', type: 'assigned', message: 'Escalated and assigned to Ananya Desai (Manager)', actor: 'System', timestamp: new Date(now - 1 * hour).toISOString() },
      ],
      createdBy: 'USR-011',
      createdDate: new Date(now - 10 * hour).toISOString(),
      updatedDate: new Date(now - 1 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000003',
      customerName: 'Meera Nair',
      customerEmail: 'meera.nair@techcorp.in',
      customerPhone: '9876543222',
      category: 'Network Issue',
      subcategory: 'VPN',
      department: 'IT',
      branch: 'Branch - Bangalore',
      subject: 'VPN connection drops every 15 minutes',
      description: 'The corporate VPN keeps disconnecting every 15 minutes. This is affecting our remote team productivity. We have tried different networks and the issue persists. All 12 team members in Bangalore are experiencing this.',
      priority: PRIORITY.HIGH,
      status: STATUS.WAITING_FOR_CUSTOMER,
      assignedTo: { id: 'USR-005', name: 'Vikram Singh' },
      slaDueDate: new Date(now + 2 * hour).toISOString(),
      slaHours: 8,
      slaRemainingSeconds: 2 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [],
      timeline: [
        { id: 'TL-015', type: 'created', message: 'Complaint submitted by customer', actor: 'Meera Nair', timestamp: new Date(now - 8 * hour).toISOString() },
        { id: 'TL-016', type: 'assigned', message: 'Assigned to Vikram Singh', actor: 'Sneha Reddy', timestamp: new Date(now - 7 * hour).toISOString() },
        { id: 'TL-017', type: 'status_change', message: 'Status changed to In Progress', actor: 'Vikram Singh', timestamp: new Date(now - 6 * hour).toISOString() },
        { id: 'TL-018', type: 'comment', message: 'We have identified a potential configuration issue with the VPN gateway. Could you please run the diagnostic tool and share the logs?', actor: 'Vikram Singh', timestamp: new Date(now - 4 * hour).toISOString() },
        { id: 'TL-019', type: 'status_change', message: 'Status changed to Waiting For Customer', actor: 'Vikram Singh', timestamp: new Date(now - 4 * hour).toISOString() },
      ],
      createdBy: 'USR-012',
      createdDate: new Date(now - 8 * hour).toISOString(),
      updatedDate: new Date(now - 4 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000004',
      customerName: 'Arjun Mehta',
      customerEmail: 'arjun.mehta@startup.io',
      customerPhone: '9876543223',
      category: 'Software Issue',
      subcategory: 'Application',
      department: 'Technical Support',
      branch: 'Branch - Pune',
      subject: 'Dashboard loading time exceeds 30 seconds',
      description: 'The analytics dashboard takes over 30 seconds to load, and sometimes times out completely. This has been happening for the past week. The issue is worse during peak hours (10 AM - 2 PM IST).',
      priority: PRIORITY.MEDIUM,
      status: STATUS.ASSIGNED,
      assignedTo: { id: 'USR-005', name: 'Vikram Singh' },
      slaDueDate: new Date(now + 16 * hour).toISOString(),
      slaHours: 24,
      slaRemainingSeconds: 16 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [],
      timeline: [
        { id: 'TL-020', type: 'created', message: 'Complaint submitted by customer', actor: 'Arjun Mehta', timestamp: new Date(now - 8 * hour).toISOString() },
        { id: 'TL-021', type: 'assigned', message: 'Auto-assigned to Technical Support', actor: 'System', timestamp: new Date(now - 8 * hour + 30000).toISOString() },
      ],
      createdBy: 'USR-013',
      createdDate: new Date(now - 8 * hour).toISOString(),
      updatedDate: new Date(now - 8 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000005',
      customerName: 'Kavita Joshi',
      customerEmail: 'kavita.joshi@enterprise.com',
      customerPhone: '9876543224',
      category: 'Account Issue',
      subcategory: 'Access Permission',
      department: 'Customer Care',
      branch: 'Head Office - Mumbai',
      subject: 'Unable to access admin panel after role change',
      description: 'My role was changed from User to Admin last week, but I still cannot access the admin panel. I keep getting a 403 Forbidden error. My account ID is ACC-2026-0089.',
      priority: PRIORITY.HIGH,
      status: STATUS.RESOLVED,
      assignedTo: { id: 'USR-003', name: 'Amit Patel' },
      slaDueDate: new Date(now - 12 * hour).toISOString(),
      slaHours: 8,
      slaRemainingSeconds: 0,
      resolutionDate: new Date(now - 14 * hour).toISOString(),
      feedbackRating: 4,
      feedbackComment: 'Issue resolved quickly. Thank you for the help!',
      attachments: [
        { id: 'ATT-004', name: 'error_screenshot.png', size: 1048576, type: 'image/png', uploadedAt: new Date(now - 20 * hour).toISOString() },
      ],
      timeline: [
        { id: 'TL-022', type: 'created', message: 'Complaint submitted by customer', actor: 'Kavita Joshi', timestamp: new Date(now - 22 * hour).toISOString() },
        { id: 'TL-023', type: 'assigned', message: 'Assigned to Amit Patel', actor: 'System', timestamp: new Date(now - 22 * hour + 60000).toISOString() },
        { id: 'TL-024', type: 'status_change', message: 'Status changed to In Progress', actor: 'Amit Patel', timestamp: new Date(now - 20 * hour).toISOString() },
        { id: 'TL-025', type: 'comment', message: 'I have identified the issue - the role permissions cache was not refreshed. Clearing the cache now.', actor: 'Amit Patel', timestamp: new Date(now - 16 * hour).toISOString() },
        { id: 'TL-026', type: 'status_change', message: 'Status changed to Resolved', actor: 'Amit Patel', timestamp: new Date(now - 14 * hour).toISOString() },
        { id: 'TL-027', type: 'comment', message: 'The permissions cache has been cleared and your admin access should now be working. Please try logging in again.', actor: 'Amit Patel', timestamp: new Date(now - 14 * hour).toISOString() },
        { id: 'TL-028', type: 'feedback', message: 'Customer rated: ★★★★☆ (4/5) - Issue resolved quickly. Thank you for the help!', actor: 'Kavita Joshi', timestamp: new Date(now - 12 * hour).toISOString() },
      ],
      createdBy: 'USR-014',
      createdDate: new Date(now - 22 * hour).toISOString(),
      updatedDate: new Date(now - 12 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000006',
      customerName: 'Deepak Gupta',
      customerEmail: 'deepak@company.co',
      customerPhone: '9876543225',
      category: 'Security Issue',
      subcategory: 'Unauthorized Access',
      department: 'IT',
      branch: 'Branch - Hyderabad',
      subject: 'Suspicious login attempts from unknown IP addresses',
      description: 'I received multiple login alerts from IP addresses I do not recognize. There were 15 failed login attempts between 2 AM and 4 AM IST today. I have changed my password but I am concerned about data security.',
      priority: PRIORITY.CRITICAL,
      status: STATUS.IN_PROGRESS,
      assignedTo: { id: 'USR-004', name: 'Sneha Reddy' },
      slaDueDate: new Date(now + 1 * hour).toISOString(),
      slaHours: 4,
      slaRemainingSeconds: 1 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [
        { id: 'ATT-005', name: 'login_alerts.pdf', size: 1572864, type: 'application/pdf', uploadedAt: new Date(now - 3 * hour).toISOString() },
      ],
      timeline: [
        { id: 'TL-029', type: 'created', message: 'Complaint submitted by customer', actor: 'Deepak Gupta', timestamp: new Date(now - 3 * hour).toISOString() },
        { id: 'TL-030', type: 'assigned', message: 'Priority escalation - assigned to Sneha Reddy (Team Lead)', actor: 'System', timestamp: new Date(now - 3 * hour + 15000).toISOString() },
        { id: 'TL-031', type: 'status_change', message: 'Status changed to In Progress', actor: 'Sneha Reddy', timestamp: new Date(now - 2.5 * hour).toISOString() },
        { id: 'TL-032', type: 'comment', message: 'We are investigating the suspicious login attempts. I have enabled additional security measures on your account. Our security team is analyzing the IP logs.', actor: 'Sneha Reddy', timestamp: new Date(now - 2 * hour).toISOString() },
      ],
      createdBy: 'USR-015',
      createdDate: new Date(now - 3 * hour).toISOString(),
      updatedDate: new Date(now - 2 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000007',
      customerName: 'Sanya Kapoor',
      customerEmail: 'sanya.kapoor@mail.com',
      customerPhone: '9876543226',
      category: 'Service Request',
      subcategory: 'New Setup',
      department: 'Infrastructure',
      branch: 'Branch - Chennai',
      subject: 'Request for new workstation setup for 5 team members',
      description: 'We have 5 new team members joining on July 25, 2026. We need workstations set up with standard software (MS Office, Teams, IDE tools, VPN) and network access configured. Please arrange laptops and peripherals.',
      priority: PRIORITY.LOW,
      status: STATUS.NEW,
      assignedTo: null,
      slaDueDate: new Date(now + 60 * hour).toISOString(),
      slaHours: 72,
      slaRemainingSeconds: 60 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [
        { id: 'ATT-006', name: 'new_joinee_list.xlsx', size: 262144, type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', uploadedAt: new Date(now - 12 * hour).toISOString() },
      ],
      timeline: [
        { id: 'TL-033', type: 'created', message: 'Complaint submitted by customer', actor: 'Sanya Kapoor', timestamp: new Date(now - 12 * hour).toISOString() },
      ],
      createdBy: 'USR-016',
      createdDate: new Date(now - 12 * hour).toISOString(),
      updatedDate: new Date(now - 12 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000008',
      customerName: 'Nikhil Rao',
      customerEmail: 'nikhil.rao@business.com',
      customerPhone: '9876543227',
      category: 'Performance Issue',
      subcategory: 'Slow System',
      department: 'Technical Support',
      branch: 'Branch - Kolkata',
      subject: 'CRM system response time exceeds 10 seconds',
      description: 'The CRM system has become extremely slow over the past 3 days. Every page takes 8-12 seconds to load. This is severely impacting our sales team productivity. We have 25 users affected.',
      priority: PRIORITY.HIGH,
      status: STATUS.ACCEPTED,
      assignedTo: { id: 'USR-005', name: 'Vikram Singh' },
      slaDueDate: new Date(now + 3 * hour).toISOString(),
      slaHours: 8,
      slaRemainingSeconds: 3 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [],
      timeline: [
        { id: 'TL-034', type: 'created', message: 'Complaint submitted by customer', actor: 'Nikhil Rao', timestamp: new Date(now - 5 * hour).toISOString() },
        { id: 'TL-035', type: 'assigned', message: 'Assigned to Vikram Singh', actor: 'Sneha Reddy', timestamp: new Date(now - 4.5 * hour).toISOString() },
        { id: 'TL-036', type: 'status_change', message: 'Status changed to Accepted', actor: 'Vikram Singh', timestamp: new Date(now - 4 * hour).toISOString() },
      ],
      createdBy: 'USR-017',
      createdDate: new Date(now - 5 * hour).toISOString(),
      updatedDate: new Date(now - 4 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000009',
      customerName: 'Ritu Agarwal',
      customerEmail: 'ritu.agarwal@org.in',
      customerPhone: '9876543228',
      category: 'General Inquiry',
      subcategory: 'Feature Request',
      department: 'Customer Care',
      branch: 'Head Office - Mumbai',
      subject: 'Request for bulk export feature in reports module',
      description: 'We need the ability to bulk export all monthly reports in a single ZIP file. Currently we have to download each report individually which is time-consuming for our finance team.',
      priority: PRIORITY.LOW,
      status: STATUS.CLOSED,
      assignedTo: { id: 'USR-003', name: 'Amit Patel' },
      slaDueDate: new Date(now - 48 * hour).toISOString(),
      slaHours: 72,
      slaRemainingSeconds: 0,
      resolutionDate: new Date(now - 50 * hour).toISOString(),
      feedbackRating: 5,
      feedbackComment: 'Excellent response! The feature request has been noted and a timeline was provided. Very satisfied with the communication.',
      attachments: [],
      timeline: [
        { id: 'TL-037', type: 'created', message: 'Complaint submitted by customer', actor: 'Ritu Agarwal', timestamp: new Date(now - 5 * day).toISOString() },
        { id: 'TL-038', type: 'assigned', message: 'Assigned to Amit Patel', actor: 'System', timestamp: new Date(now - 5 * day + 60000).toISOString() },
        { id: 'TL-039', type: 'status_change', message: 'Status changed to In Progress', actor: 'Amit Patel', timestamp: new Date(now - 4.5 * day).toISOString() },
        { id: 'TL-040', type: 'comment', message: 'Thank you for the suggestion. We have added this to our product roadmap. Expected delivery in Q4 2026.', actor: 'Amit Patel', timestamp: new Date(now - 4 * day).toISOString() },
        { id: 'TL-041', type: 'status_change', message: 'Status changed to Resolved', actor: 'Amit Patel', timestamp: new Date(now - 50 * hour).toISOString() },
        { id: 'TL-042', type: 'status_change', message: 'Status changed to Closed', actor: 'System', timestamp: new Date(now - 48 * hour).toISOString() },
      ],
      createdBy: 'USR-018',
      createdDate: new Date(now - 5 * day).toISOString(),
      updatedDate: new Date(now - 48 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000010',
      customerName: 'Manish Tiwari',
      customerEmail: 'manish.t@gmail.com',
      customerPhone: '9876543229',
      category: 'Billing Issue',
      subcategory: 'Refund Request',
      department: 'Finance',
      branch: 'Branch - Ahmedabad',
      subject: 'Refund not received for cancelled subscription',
      description: 'I cancelled my Premium subscription on July 1, 2026 and was promised a refund within 7-10 business days. It has been 18 days and I have not received the refund of ₹8,500. Order ID: ORD-2026-44521.',
      priority: PRIORITY.MEDIUM,
      status: STATUS.IN_PROGRESS,
      assignedTo: { id: 'USR-003', name: 'Amit Patel' },
      slaDueDate: new Date(now + 10 * hour).toISOString(),
      slaHours: 24,
      slaRemainingSeconds: 10 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [
        { id: 'ATT-007', name: 'cancellation_confirmation.pdf', size: 524288, type: 'application/pdf', uploadedAt: new Date(now - 14 * hour).toISOString() },
      ],
      timeline: [
        { id: 'TL-043', type: 'created', message: 'Complaint submitted by customer', actor: 'Manish Tiwari', timestamp: new Date(now - 14 * hour).toISOString() },
        { id: 'TL-044', type: 'assigned', message: 'Auto-assigned to Finance department', actor: 'System', timestamp: new Date(now - 14 * hour + 30000).toISOString() },
        { id: 'TL-045', type: 'assigned', message: 'Assigned to Amit Patel', actor: 'Sneha Reddy', timestamp: new Date(now - 12 * hour).toISOString() },
        { id: 'TL-046', type: 'status_change', message: 'Status changed to In Progress', actor: 'Amit Patel', timestamp: new Date(now - 10 * hour).toISOString() },
        { id: 'TL-047', type: 'comment', message: 'Hi Manish, I am looking into your refund request. I can see the cancellation was processed. Let me check with the payment gateway team regarding the refund status.', actor: 'Amit Patel', timestamp: new Date(now - 8 * hour).toISOString() },
      ],
      createdBy: 'USR-019',
      createdDate: new Date(now - 14 * hour).toISOString(),
      updatedDate: new Date(now - 8 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000011',
      customerName: 'Lakshmi Menon',
      customerEmail: 'lakshmi.menon@corp.in',
      customerPhone: '9876543230',
      category: 'Hardware Issue',
      subcategory: 'Printer',
      department: 'Infrastructure',
      branch: 'Branch - Chennai',
      subject: 'Office printer not responding - 3rd floor',
      description: 'The HP LaserJet Pro printer on the 3rd floor has stopped working. It shows "Offline" status on all connected computers. Power cycling did not help. 20+ employees are affected.',
      priority: PRIORITY.MEDIUM,
      status: STATUS.NEW,
      assignedTo: null,
      slaDueDate: new Date(now + 20 * hour).toISOString(),
      slaHours: 24,
      slaRemainingSeconds: 20 * 3600,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [],
      timeline: [
        { id: 'TL-048', type: 'created', message: 'Complaint submitted by customer', actor: 'Lakshmi Menon', timestamp: new Date(now - 4 * hour).toISOString() },
      ],
      createdBy: 'USR-020',
      createdDate: new Date(now - 4 * hour).toISOString(),
      updatedDate: new Date(now - 4 * hour).toISOString(),
    },
    {
      id: 'TKT-2026-000012',
      customerName: 'Aditya Saxena',
      customerEmail: 'aditya.s@tech.co',
      customerPhone: '9876543231',
      category: 'Software Issue',
      subcategory: 'Database',
      department: 'IT',
      branch: 'Branch - Bangalore',
      subject: 'Database connection pool exhaustion during peak hours',
      description: 'Our production database is running out of connection pool during peak hours (10AM-2PM). We are seeing "Connection pool exhausted" errors. This is causing intermittent 500 errors for end users.',
      priority: PRIORITY.CRITICAL,
      status: STATUS.IN_PROGRESS,
      assignedTo: { id: 'USR-004', name: 'Sneha Reddy' },
      slaDueDate: new Date(now + 0.5 * hour).toISOString(),
      slaHours: 4,
      slaRemainingSeconds: 1800,
      resolutionDate: null,
      feedbackRating: null,
      feedbackComment: null,
      attachments: [],
      timeline: [
        { id: 'TL-049', type: 'created', message: 'Complaint submitted by customer', actor: 'Aditya Saxena', timestamp: new Date(now - 3.5 * hour).toISOString() },
        { id: 'TL-050', type: 'assigned', message: 'Critical priority - assigned to Sneha Reddy (Team Lead)', actor: 'System', timestamp: new Date(now - 3.5 * hour + 15000).toISOString() },
        { id: 'TL-051', type: 'status_change', message: 'Status changed to In Progress', actor: 'Sneha Reddy', timestamp: new Date(now - 3 * hour).toISOString() },
        { id: 'TL-052', type: 'sla_warning', message: 'SLA breach warning - Less than 25% time remaining', actor: 'System', timestamp: new Date(now - 1 * hour).toISOString() },
      ],
      createdBy: 'USR-021',
      createdDate: new Date(now - 3.5 * hour).toISOString(),
      updatedDate: new Date(now - 1 * hour).toISOString(),
    },
  ];
};

const initialState = {
  items: generateMockComplaints(),
  selectedComplaint: null,
  loading: false,
  error: null,
  totalCount: 12,
  nextSequence: 13,
  filters: {
    search: '',
    status: [],
    priority: [],
    department: [],
    category: [],
    assignedTo: '',
    dateRange: [null, null],
    branch: '',
  },
  sorting: { field: 'createdDate', order: 'desc' },
  pagination: { page: 0, pageSize: 25 },
};

const complaintSlice = createSlice({
  name: 'complaints',
  initialState,
  reducers: {
    setComplaints(state, action) {
      state.items = action.payload;
    },
    addComplaint(state, action) {
      const ticketId = generateTicketId(state.nextSequence);
      const newComplaint = {
        ...action.payload,
        id: ticketId,
        status: STATUS.NEW,
        assignedTo: null,
        slaRemainingSeconds: (action.payload.slaHours || 24) * 3600,
        resolutionDate: null,
        feedbackRating: null,
        feedbackComment: null,
        timeline: [
          {
            id: `TL-${Date.now()}`,
            type: 'created',
            message: 'Complaint submitted by customer',
            actor: action.payload.customerName,
            timestamp: new Date().toISOString(),
          },
        ],
        createdDate: new Date().toISOString(),
        updatedDate: new Date().toISOString(),
      };
      state.items.unshift(newComplaint);
      state.nextSequence += 1;
      state.totalCount += 1;
    },
    updateComplaint(state, action) {
      const index = state.items.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload, updatedDate: new Date().toISOString() };
      }
      if (state.selectedComplaint?.id === action.payload.id) {
        state.selectedComplaint = { ...state.selectedComplaint, ...action.payload };
      }
    },
    updateComplaintStatus(state, action) {
      const { id, status, actor } = action.payload;
      const index = state.items.findIndex(c => c.id === id);
      if (index !== -1) {
        state.items[index].status = status;
        state.items[index].updatedDate = new Date().toISOString();
        state.items[index].timeline.push({
          id: `TL-${Date.now()}`,
          type: 'status_change',
          message: `Status changed to ${status}`,
          actor: actor || 'System',
          timestamp: new Date().toISOString(),
        });
        if (status === STATUS.RESOLVED) {
          state.items[index].resolutionDate = new Date().toISOString();
        }
      }
    },
    assignComplaint(state, action) {
      const { id, assignee, actor } = action.payload;
      const index = state.items.findIndex(c => c.id === id);
      if (index !== -1) {
        state.items[index].assignedTo = assignee;
        state.items[index].updatedDate = new Date().toISOString();
        if (state.items[index].status === STATUS.NEW) {
          state.items[index].status = STATUS.ASSIGNED;
        }
        state.items[index].timeline.push({
          id: `TL-${Date.now()}`,
          type: 'assigned',
          message: `Assigned to ${assignee.name}`,
          actor: actor || 'System',
          timestamp: new Date().toISOString(),
        });
      }
    },
    addTimelineEntry(state, action) {
      const { id, entry } = action.payload;
      const index = state.items.findIndex(c => c.id === id);
      if (index !== -1) {
        state.items[index].timeline.push({
          id: `TL-${Date.now()}`,
          ...entry,
          timestamp: new Date().toISOString(),
        });
        state.items[index].updatedDate = new Date().toISOString();
      }
    },
    addFeedback(state, action) {
      const { id, rating, comment } = action.payload;
      const index = state.items.findIndex(c => c.id === id);
      if (index !== -1) {
        state.items[index].feedbackRating = rating;
        state.items[index].feedbackComment = comment;
        state.items[index].timeline.push({
          id: `TL-${Date.now()}`,
          type: 'feedback',
          message: `Customer rated: ${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5)${comment ? ' - ' + comment : ''}`,
          actor: state.items[index].customerName,
          timestamp: new Date().toISOString(),
        });
      }
    },
    selectComplaint(state, action) {
      state.selectedComplaint = state.items.find(c => c.id === action.payload) || null;
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 0;
    },
    resetFilters(state) {
      state.filters = initialState.filters;
      state.pagination.page = 0;
    },
    setSorting(state, action) {
      state.sorting = action.payload;
    },
    setPagination(state, action) {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    deleteComplaint(state, action) {
      state.items = state.items.filter(c => c.id !== action.payload);
      if (state.selectedComplaint?.id === action.payload) {
        state.selectedComplaint = null;
      }
    },
    // SLA timer tick
    tickSLA(state) {
      state.items.forEach(complaint => {
        if (complaint.status !== STATUS.RESOLVED && complaint.status !== STATUS.CLOSED) {
          complaint.slaRemainingSeconds = Math.max(-86400, complaint.slaRemainingSeconds - 1);
        }
      });
    },
  },
});

export const {
  setComplaints, addComplaint, updateComplaint, updateComplaintStatus,
  assignComplaint, addTimelineEntry, addFeedback, selectComplaint,
  setFilters, resetFilters, setSorting, setPagination,
  setLoading, setError, tickSLA, deleteComplaint,
} = complaintSlice.actions;

// Selectors
export const selectAllComplaints = (state) => state.complaints.items;
const selectFilters = (state) => state.complaints.filters;

export const selectFilteredComplaints = createSelector(
  [selectAllComplaints, selectFilters],
  (items, filters) => {
    return items.filter(c => {
      if (filters.search) {
        const search = filters.search.toLowerCase();
        const searchMatch = (
          c.id.toLowerCase().includes(search) ||
          c.customerName.toLowerCase().includes(search) ||
          c.subject.toLowerCase().includes(search) ||
          c.customerEmail.toLowerCase().includes(search) ||
          (c.customerPhone && c.customerPhone.includes(search)) ||
          (c.department && c.department.toLowerCase().includes(search))
        );
        if (!searchMatch) return false;
      }
      if (filters.status.length > 0 && !filters.status.includes(c.status)) return false;
      if (filters.priority.length > 0 && !filters.priority.includes(c.priority)) return false;
      if (filters.department.length > 0 && !filters.department.includes(c.department)) return false;
      if (filters.category.length > 0 && !filters.category.includes(c.category)) return false;
      if (filters.branch && c.branch !== filters.branch) return false;
      return true;
    });
  }
);
export const selectComplaintById = (id) => (state) => state.complaints.items.find(c => c.id === id);
export const selectComplaintStats = (state) => {
  const items = state.complaints.items;
  return {
    total: items.length,
    newCount: items.filter(c => c.status === STATUS.NEW).length,
    assignedCount: items.filter(c => c.status === STATUS.ASSIGNED).length,
    inProgressCount: items.filter(c => c.status === STATUS.IN_PROGRESS).length,
    resolvedCount: items.filter(c => c.status === STATUS.RESOLVED).length,
    closedCount: items.filter(c => c.status === STATUS.CLOSED).length,
    escalatedCount: items.filter(c => c.status === STATUS.ESCALATED).length,
    pendingCount: items.filter(c => ![STATUS.RESOLVED, STATUS.CLOSED].includes(c.status)).length,
    overdueCount: items.filter(c => c.slaRemainingSeconds <= 0 && ![STATUS.RESOLVED, STATUS.CLOSED].includes(c.status)).length,
    criticalCount: items.filter(c => c.priority === PRIORITY.CRITICAL).length,
    highCount: items.filter(c => c.priority === PRIORITY.HIGH).length,
    avgRating: (() => {
      const rated = items.filter(c => c.feedbackRating);
      return rated.length > 0 ? (rated.reduce((sum, c) => sum + c.feedbackRating, 0) / rated.length).toFixed(1) : '0.0';
    })(),
  };
};

export default complaintSlice.reducer;
