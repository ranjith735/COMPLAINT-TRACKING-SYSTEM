# Complaint Tracking System – Master Implementation Prompt (Production-Grade)

## Objective
Transform the existing Complaint Tracking System into a production-ready Enterprise Customer Experience & Ticket Resolution Management Platform.

Do **not** rebuild the project from scratch. Analyze the existing codebase and progressively improve it while preserving the current architecture and working functionality.

---

## Phase 1 – Core Logic Validation
Analyze every module and ensure that every business rule is correctly implemented.

Validate and improve:
* Authentication
* Authorization
* Registration
* User Management
* Roles
* Departments
* Complaint Categories
* Complaint Creation
* Complaint Assignment
* Complaint Status
* Complaint Priority
* SLA Logic
* Escalation Logic
* Resolution Logic
* Feedback
* Notifications
* Reports
* Dashboard
* Search
* Filters
* Sorting
* Pagination
* Attachments
* Activity Logs
* Audit Logs

Every field must be validated both on the frontend and backend.
No broken workflow should remain.

---

## Phase 2 – Complete Database Architecture
Review and redesign the database only where necessary.
Create proper relationships for:
Users ➔ Departments ➔ Roles ➔ Complaints ➔ Complaint History ➔ Comments ➔ Attachments ➔ Notifications ➔ SLA Policies ➔ Escalations ➔ Knowledge Base ➔ Audit Logs ➔ Reports ➔ Analytics ➔ Settings ➔ System Configuration

### Requirements
* Proper indexing
* Transactions where appropriate
* Referential integrity
* Soft delete support
* Audit timestamps
* Optimized queries
* Seed data
* Migration support
* Backup strategy

---

## Phase 3 – API Standardization
Every module must expose clean REST APIs.
Each API should include:
* Validation
* Authentication
* Authorization
* Pagination
* Filtering
* Sorting
* Searching
* Error handling
* Logging
* Versioning
* Rate limiting
* Consistent response format

Example response structure:
```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": {},
  "pagination": {},
  "errors": null,
  "timestamp": "2026-07-29T00:00:00Z"
}
```

Generate complete API documentation.

---

## Phase 4 – Enterprise Workflow Engine
Implement configurable workflows:
Complaint ➔ Assignment ➔ Investigation ➔ Resolution ➔ Verification ➔ Customer Confirmation ➔ Closure ➔ Archive

Every transition must be logged.
Every workflow must be configurable.

---

## Phase 5 – Business Rules Engine
Move business rules into configurable policies instead of hard-coded logic.
Examples:
* SLA rules
* Escalation rules
* Priority rules
* Assignment rules
* Working hours
* Holiday calendars
* Approval rules
* Notification rules

---

## Phase 6 – Enterprise Dashboard
Create dashboards for:
* Customer
* Engineer
* Manager
* Department Head
* Administrator
* Executive

Each dashboard should display only relevant information.

---

## Phase 7 – Security Hardening
Implement:
* RBAC
* Permission matrix
* Secure JWT handling
* Refresh tokens
* Password reset
* MFA-ready architecture
* Session management
* Audit trail
* Login history
* API protection
* Input validation
* XSS protection
* CSRF protection (if applicable)
* Security headers

---

## Phase 8 – Performance Optimization
Improve:
* Query performance
* API latency
* Lazy loading
* Code splitting
* Image optimization
* Caching
* Pagination
* Background processing
* Database indexing

Target:
* Page load < 2 seconds
* API response < 300 ms for common operations

---

## Phase 9 – Customer Experience
Implement:
* Real-time status updates
* Complaint timeline
* Resolution tracking
* Customer feedback
* Satisfaction rating
* Complaint reopening
* Knowledge suggestions
* Notification center

---

## Phase 10 – Reporting & Analytics
Provide:
* Executive dashboard
* SLA analytics
* Engineer productivity
* Department performance
* Complaint trends
* Resolution trends
* Customer satisfaction
* Export to PDF, Excel, and CSV

---

## Phase 11 – Testing
Perform:
* Unit testing
* Integration testing
* API testing
* End-to-end testing
* UI testing
* Responsive testing
* Security testing
* Performance testing

Fix every issue found.

---

## Phase 12 – Production Deployment
Prepare for deployment with:
* Docker
* Environment configuration
* CI/CD pipeline
* Logging
* Monitoring
* Health checks
* Backup & recovery
* API documentation
* User manual
* Administrator guide

---

## Quality Gates
A module is considered complete only if:
* Business logic is correct.
* Database schema is normalized and optimized.
* APIs are documented and tested.
* UI is responsive.
* Validation exists on both client and server.
* Errors are handled gracefully.
* Security checks pass.
* No console errors.
* No API errors.
* No broken links.
* No unused code.
* Performance targets are met.
* Feature works end-to-end.

---

## Delivery Process
Implement **one module at a time**.
For each module provide:
1. Features implemented
2. Business rules applied
3. Database changes
4. API endpoints added/modified
5. Frontend changes
6. Backend changes
7. Files modified
8. Test cases executed
9. Issues fixed
10. Remaining work

Do not move to the next module until the current one is fully completed and verified.

---

## Final Goal
Deliver a production-quality Complaint Tracking System that can realistically be adopted by an organization. The implementation should emphasize maintainability, clear architecture, robust validation, reliable APIs, secure access control, strong testing, and consistent user experience rather than unnecessary complexity. Every feature should be functional, integrated, and thoroughly verified from the database through the API to the user interface.
