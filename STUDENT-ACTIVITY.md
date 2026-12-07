# CC106 — LeaveFlow practical project

**Activity:** Deploy a functional two-role leave application system and populate it with your own synthetic data.

## Learning outcomes

1. Configure Laravel to use an individually created MySQL database.
2. Run migrations and understand foreign-key relationships.
3. Create user accounts, leave types, and employee applications through CRUD interfaces.
4. Explain the Laravel MVC lifecycle, named routes, request validation and middleware.
5. Demonstrate a two-role approval workflow while preserving access restrictions.

## Assessment checklist (100 points)

| Area | Points |
|---|---:|
| Laravel environment, DB creation and migrations | 20 |
| Original user accounts and leave type records | 15 |
| Employee application CRUD demonstration | 20 |
| Admin approve/reject functionality | 20 |
| Validation and role-based access demonstration | 15 |
| Screenshots and code explanation | 10 |

**Required:** Use invented/non-sensitive names and request descriptions. Do not submit your `.env`, raw passwords or real personnel information.

**Customization challenge:** Modify the system's branding, replace the default sample page labels with your chosen organization context, and add one extra validated input field to leave types or applications (include a migration and show the field on listing/detail pages).

## Suggested test sequence

- Empty database: check there are no users or leave types.
- Initialize admin; sign in.
- Create 3 leave types and 2 employees.
- Log in as employee A and create 2 applications.
- Edit application 1 and delete application 2 while pending.
- Create 2 more applications and have the admin approve one and reject the other (with remarks).
- Confirm the employee can view both decisions, but cannot modify reviewed requests.
- Confirm employee B cannot view employee A's application directly via URL.

## Questions for the class

1. Why do we create the database before running migrations?
2. Which code creates and validates the first administrator?
3. Which database column identifies the employee who filed the request?
4. How does the application distinguish pending and reviewed requests?
5. What happens if an employee attempts to open another employee's request URL?
6. Why is the administrator prevented from deleting a user with leave history?
