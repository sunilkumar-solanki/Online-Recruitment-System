# Online Recruitment System

## Backend

The Express backend uses **MySQL**. Configure `backend/.env` from `backend/.env.example`, create the database with `backend/schema.sql`, and choose a strong `JWT_SECRET`. Never commit that file.

Run it with:

```bash
cd backend
npm install
npm run dev
```

The React app uses `http://localhost:5000/api` by default. To use a different host, set `VITE_API_URL` in `frontend/.env`.

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Register applicant | Public |
| POST | `/api/auth/login` | Login applicant or admin | Public |
| GET | `/api/jobs` | List jobs | Public |
| GET | `/api/jobs/:id` | Job details | Public |
| POST/PUT/DELETE | `/api/jobs[/:id]` | Manage jobs | Admin |
| POST | `/api/applications` | Submit application | Applicant |
| GET | `/api/applications/my-applications` | Applicant history | Applicant |
| GET | `/api/applications/:id` | Application details | Owner/Admin |
| GET | `/api/admin/dashboard` | Dashboard totals/recent applications | Admin |
| GET | `/api/admin/applications` | All applications | Admin |
| PUT | `/api/admin/applications/:id/status` | Update status | Admin |
| GET | `/api/admin/applicants` | Applicant records | Admin |
| GET | `/api/admin/applicants/:id` | Applicant details/history | Admin |
| GET/PUT | `/api/users/profile` | Own profile | Authenticated |

Collections are `users`, `jobs`, and `applications`. Applications enforce a unique applicant/job pair and store the UI’s phone, education, experience, and resume filename fields.
