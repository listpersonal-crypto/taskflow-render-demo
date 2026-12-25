# TaskFlow – Render Demo

A frontend-only interactive demonstration of the Task Management workflow.

## Run locally
1. Install Node.js 18+.
2. Extract this ZIP.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite.

## Deploy to Render
1. Upload this project to a GitHub repository.
2. In Render, choose **New + → Static Site**.
3. Connect the repository.
4. Build command: `npm install && npm run build`
5. Publish directory: `dist`
6. Deploy.

A `render.yaml` blueprint is included.

## Demo features
- Role selector: Admin, Supervisor, Team Leader and Employee.
- Dashboard summary and location filtering.
- Task catalogue and workflow steps.
- Employee directory with location, PhoneBox, mobile, device identifier and activity status.
- Smart assignment preview with duplicate-task prevention.
- Task history and status updates.
- Demo changes are stored in browser localStorage.

## Important limitations
This is a **frontend demo**, not a production system. It has no real authentication, server-side authorization, shared database, push notifications or secure multi-user persistence. Browser localStorage is only local to the device/browser used for the demo. Do not put real employee personal data in the public demo.

Before production, connect a backend and database (for example, Supabase or a secured API), implement authentication and role-based access control on the server, and enforce a unique database constraint on `(employee_id, task_id)`.

Public reviews and social engagement must remain genuine and voluntary. Do not incentivize fabricated reviews or artificial likes, follows, views, subscriptions or comments.
