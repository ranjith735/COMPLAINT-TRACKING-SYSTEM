# Complaint Tracking System – Enterprise Transformation Master Prompt

## Objective
Transform the existing **Complaint Tracking System** into a **production-ready Enterprise Customer Experience & Ticket Resolution Management System (CXTRMS)**.

The application should no longer resemble a student project. It should meet enterprise standards similar in quality, usability, scalability, and architecture to platforms such as **ServiceNow**, **Jira Service Management**, **Freshservice**, and **Zoho Desk**.

**Important Guidelines**
* Analyze the existing codebase before making changes.
* Reuse existing architecture and components wherever possible.
* Do not recreate existing functionality.
* Do not introduce dummy data.
* Every feature must be fully integrated with the backend database and APIs.
* Maintain a modular, scalable, and maintainable codebase.
* Complete one module fully before moving to the next.

---

## 1. Complaint Registration
### Objective
Redesign the complaint creation process to provide a fast, professional, and user-friendly experience.

### Requirements
* **Complaint Modal:** Replace the standalone "Raise Complaint" page with a modal popup. Open the modal from the Dashboard and Complaint List using a **+ Raise Complaint** button. Support keyboard shortcuts (optional). Fully responsive modal.
* **Customer Selection:** Users must first select a customer before raising a complaint. Automatically populate: Customer Name, Contact Number, Email Address, Company Name, Product, Contract Details, SLA Policy, Support Level.
* **Complaint Information:** Complaint Title, Complaint Description, Category, Subcategory, Priority, Severity, Impact, Department, Assigned Team, Due Date, Expected Resolution Time, Tags.
* **Attachment Management:** Support multiple file upload, drag-and-drop upload, image preview, PDF preview, view attachment, download attachment, replace attachment, delete attachment, file size validation, file type validation, upload progress indicator.

---

## 2. Complaint Management
Redesign the complaint list into an enterprise-grade data management interface.

### Features
* Global search
* Advanced search
* Multi-filter support
* Column filters
* Sorting
* Pagination
* Column visibility
* Saved views
* Bulk selection
* Bulk update
* Bulk delete
* Export to Excel
* Export to PDF
* Print support

### Visual Indicators
* Status badges
* Priority color coding
* SLA countdown timer
* Escalation indicators
* Overdue highlights
* Assignment indicators

---

## 3. AI Support Assistant
Implement a floating AI assistant available throughout the application.

### UI
* Floating draggable assistant button
* Expandable chat window
* Minimize/maximize support
* Responsive layout

### Capabilities
* Raise complaints
* Track complaint status
* Search knowledge base
* Troubleshooting guidance
* Frequently Asked Questions
* Ticket suggestions
* Similar complaint recommendations
* Basic AI assistance

---

## 4. Knowledge Base
Implement an enterprise knowledge management module.

### Categories
* Installation Guides
* User Manuals
* Technical Issues
* Network Issues
* Billing Support
* Product Documentation
* Troubleshooting
* Frequently Asked Questions

### Features
* Global search
* Category filters
* Tags
* Popular articles
* Recently viewed
* Related articles
* PDF downloads
* Rich text articles
* Version history

---

## 5. Workflow Engine
Complete the workflow engine.

### Features
* Workflow Designer
* Approval Workflow
* Escalation Matrix
* SLA Routing
* Automatic Assignment
* Manual Assignment
* Reminder Rules
* Notification Rules
* Workflow History
* Approval History
* Workflow Versioning

---

## 6. Database Layer
Complete backend implementation using MongoDB.

### Requirements
* Proper schema design
* Entity relationships
* Indexing
* Transactions where applicable
* Soft delete
* Audit timestamps
* Backup strategy
* Data validation
* Migration support

---

## 7. API Layer
Every module must communicate only through REST APIs.

### API Requirements
* Authentication
* Authorization
* CRUD operations
* Validation
* Pagination
* Filtering
* Sorting
* Search
* Error handling
* Logging
* API versioning
* Consistent response structure

### Modules
* Authentication
* Users
* Customers
* Complaints
* Dashboard
* Workflow
* Knowledge Base
* Chat Assistant
* Notifications
* Reports
* File Management
* Settings

*No hardcoded or dummy data should remain.*

---

## 8. Organization Switcher
Replace the existing company/vertical switch with an enterprise selector.

### Features
* Card layout
* Grid layout
* Company logo
* Company icon
* Company information
* Hover effects
* Smooth animations
* Search organizations
* Favorite organizations

---

## 9. Dashboard
Redesign the dashboard for enterprise responsiveness.

### Expanded Sidebar
* Large KPI cards
* Detailed charts
* Full analytics
* Large widgets

### Collapsed Sidebar
* Compact cards
* Responsive widgets
* Optimized spacing

### Dashboard Widgets
* Complaint Summary
* SLA Compliance
* Open Tickets
* Overdue Tickets
* Team Workload
* Resolution Trends
* Customer Satisfaction
* Recent Activity
* Notifications
* Quick Actions

---

## 10. User Profile
Create a comprehensive enterprise profile.

### Sections
* Profile Photo
* Employee Details
* Company Information
* Department
* Designation
* Contact Details
* Activity History
* Login History
* Security Settings
* Password Management
* Multi-Factor Authentication (MFA-ready)
* Active Sessions
* Notification Preferences

---

## 11. Organization Profile
Store complete organization details.

### Information
* Company Logo
* Company Name
* Address
* GST
* PAN
* Website
* Support Email
* Phone Number
* Working Hours
* Holiday Calendar
* SLA Policies
* Business Units

---

## 12. Enterprise Settings
Redesign settings into modular sections.

### Modules
* General
* Appearance
* Themes
* Notifications
* Security
* Workflow
* Integrations
* User Management
* Roles & Permissions
* Backup & Restore
* API Keys
* Email Configuration
* SMS Configuration
* AI Configuration
* Audit Settings
* System Configuration

*Use a clean card-based interface with intuitive navigation.*

---

## 13. UI/UX Standards
Apply a consistent enterprise design system.

### Design Principles
* Responsive layouts
* Spacing optimization
* Rounded card layouts
* Professional typography
* Consistent iconography
* Glassmorphism highlights
* Smooth transition animations
* Skeleton loading blocks
* Floating notification toast messages
* Empty-state graphics
* Sticky table headings
* Secure forms inputs
* Curated color palettes
* Dark and Light theme presets
* Optimized sidebar panels
* Breadcrumbs navigation

---

## 14. Security
Implement enterprise-grade security.

### Requirements
* JWT Authentication
* Role-Based Access Control (RBAC)
* Fine-grained permissions
* Secure password storage
* Session management
* Audit logging
* API protection
* Input validation
* Secure file uploads
* Rate limiting
* Security headers

---

## 15. Performance
Optimize the application.

### Frontend
* Lazy loading
* Code splitting
* Optimized rendering
* Image optimization

### Backend
* Query optimization
* Database indexing
* Efficient API responses
* Background processing

---

## 16. Testing & Quality Assurance
Validate every module.

### Testing
* Unit Testing
* Integration Testing
* API Testing
* End-to-End Testing
* Responsive Testing
* Security Testing
* Performance Testing

*Fix all identified issues before marking a module as complete.*

---

## 17. Production Readiness
Prepare the application for deployment.

### Requirements
* Docker support
* Environment configuration
* CI/CD readiness
* Health monitoring
* Centralized logging
* Backup & Restore
* API Documentation
* User Documentation
* Deployment Guide

---

## Definition of Done
A feature is complete only if:
* Business logic is fully implemented.
* Frontend and backend are integrated.
* Database operations are functional.
* APIs are tested.
* Validation exists on both client and server.
* Security requirements are satisfied.
* UI is responsive across devices.
* No console errors or warnings remain.
* No API errors remain.
* Code follows the existing project architecture.
* Documentation is updated.

---

## Final Goal
Deliver a **production-ready Enterprise Customer Experience & Ticket Resolution Management System (CXTRMS)** with complete end-to-end lifecycle management, workflow engines, SLA controls, and dashboard widgets.
