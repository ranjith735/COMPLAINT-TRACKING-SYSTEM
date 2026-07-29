# Enterprise Complaint Tracking System - Complete Enhancement Prompt

You are a Senior Full Stack Developer and Enterprise UI/UX Architect.

Redesign and enhance my existing Complaint Tracking System into a modern Enterprise-grade application. Keep all existing business logic, APIs, database schema, authentication, authorization, CRUD operations, and workflows intact. Only improve the UI/UX and implement the new features listed below.

## General Requirements
* Rename the application title from Enterprise HQ to Complaint Tracking System.
* Use a modern enterprise dashboard design.
* Improve spacing, typography, icons, colors, and responsiveness.
* Maintain all existing functionalities.
* Every new feature must be fully functional.

---

## 1. Smart Sidebar
Implement a professional enterprise sidebar.

### Features
* Expand / Collapse sidebar.
* Smooth animation.
* Icons only when collapsed.
* Icons + labels when expanded.
* Save sidebar state per user.
* Mobile should auto collapse.
* Add a floating sidebar controller containing:
  * Collapse Left
  * Expand Right
  * Compact Mode
  * Full Width Mode
* Clicking each icon should immediately change the sidebar layout.

---

## 2. Settings Panel
Next to the user profile, place a Settings (⚙) icon. Clicking it should open a right-side settings drawer.

### Sections
* **Notification Settings:** Toggle alerts for Complaint Assigned, Complaint Updated, SLA Breach, Escalation, New Comment, Email, and Browser notifications.
* **Layout Settings:** Toggle Sidebar states (Expand, Collapse, Compact, Auto Collapse, Fixed Sidebar, Fixed Header, Sticky Header).
* **Appearance Theme:** Light Theme, Dark Theme, System Theme presets.
* **Accent Colors:** Predefined theme options (Blue, Green, Purple, Orange).
* **Font Size:** Selection options (Small, Medium, Large).
* **Density:** Density parameters (Compact, Comfortable, Spacious).
* *Save all preferences automatically.*

---

## 3. Header Redesign
Replace the existing header with a modern enterprise header.
* Include: Application Logo, Complaint Tracking System title, Global Search, Notifications, Settings, and Profile.
* Remove unnecessary top buttons, keeping the UI clean.

---

## 4. Navigation Menu
Expand the navigation menu items list:
* Dashboard, Raise Complaint, My Complaints, Assigned Complaints, All Complaints, Knowledge Base, Reports, Analytics, Teams, Users, Departments, Billing, Support, Chat Support, Settings, Activity Logs, Audit Logs, System Configuration, Profile, Help Center.

---

## 5. Knowledge Base
Create a complete, comprehensive Knowledge Base module.
* **Categories:** Getting Started, Raise Complaint Guide, Priority Levels, Troubleshooting, Password Reset, Login Issues, Network Issues, Software Issues, Hardware Issues, Printer Issues, Email Issues, VPN Issues, FAQs, Video Tutorials, Documents, Downloads.
* **Features:** Search articles, related articles, popular articles, recently viewed list.

---

## 6. Complaint Popup
Raise Complaint should open as a professional popup modal instead of another page.
* **Fields:** Complaint Title, Category, Priority, Department, Assign To, Description, Attachment upload (drag and drop support, images, screenshots preview).

---

## 7. Complaint Details
Each ticket view contains detailed context blocks:
* Actions (View, Edit, Delete, Download Attachment).
* History log (Timeline feed, Activity Log, Comments, Internal Private Notes, Status History, Escalation History).

---

## 8. Complaint Search
Implement advanced enterprise-level searching parameters:
* Search by ID, Title, Employee Name, Email, Department, Status, Priority, Category, Date, Assigned Person, and Description.
* Global search searches across all tables and modules.

---

## 9. Communication
Inside every complaint detail view:
* Employee Contact info (Email, Phone number).
* Action buttons (WhatsApp message, Call dialer, Send Email triggers).
* Copy functions (Copy Email, Copy Phone).
* Quick Reply templates and full conversation histories.

---

## 10. Attachments
* Support uploads for: Images, PDFs, Excel sheets, Word docs, Videos, and Screenshots.
* Features: Inline previews, file download links, delete verification, and multi-file selections.

---

## 11. Dashboard
Improve the dashboard widgets system:
* Key indicators (Today's complaints count, Pending, Resolved, Closed, High Priority, SLA Breached, Average Resolution Time).
* Visual boards (Monthly Trends line charts, Department Performance boards, Top Categories pie charts).
* Lists (Recent activities feed, recent complaints queue, quick actions shortcut grid).

---

## 12. Notifications
* Notification Center support: Unread count badges, Mark as Read, Mark All as Read, Delete alerts, categories filtering, and query search box.

---

## 13. Reports
* Export capabilities: PDF, Excel sheet, CSV, Print layouts.
* Features: Scheduled reports cron rules, graphs/charts visualization, Department reports, and performance reports.

---

## 14. Chat Support
Implement a Chat Support communication module.
* Features: Support Chat logs, Internal Chat, Complaint discussions, User @mentions, Attach files, Emoji support, typing indicators, and user online/active indicators.

---

## 15. User Profile
Comprehensive user section:
* My Profile details, Change Password forms, Preferences settings, Profile Photo upload, Language selection, Theme mode, and Sign Out triggers.

---

## 16. UI Improvements
* Modern design systems: Card layouts, rounded buttons, professional vector icons, soft drop-shadow offsets, micro-animations, hover transition effects, scrollable responsive tables, paginations controls, sticky header and sticky filters bar.

---

## 17. Important Constraints
* **Do NOT modify:** Backend, REST APIs, Database collection schemas, Authentication flows, Role-based authorization rules, Core business logic calculations, CRUD algorithms, client-side validation rules, or Route mappings.
* Only improve the visual UI layout, styling system, and modern user-friendly interactive workflows.
