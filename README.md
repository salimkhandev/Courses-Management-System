# Course Platform — Online Course Management System

A generic, offline-first course selling platform: students browse courses, pay via manual payment verification (screenshot + admin approval), and watch video lessons — streaming or downloaded for offline use. Admins manage courses, students, payments, certificates, notifications, physical classes and success stories.

Fully white-label: all branding, contact details and payment instructions are driven by environment variables — no code changes needed to deploy for a different academy or instructor.

## Key Features

1. **Secure Video Streaming:** Videos are served with access checks; purchased content stays private to the student's account.
2. **Offline-First (PWA):** Students can download videos for offline viewing via OPFS + a custom service worker.
3. **Role-Based Workflows:** Separate dashboards for Admins and Students.
4. **Course-Specific Payments:** Manual payment flow — student submits a screenshot, admin approves, access is granted. Payment methods/accounts are configured via env vars.
5. **Certificates & Success Stories:** Auto-issued completion certificates and a student success-story showcase.
6. **Physical Classes:** Optional offline/physical class management with registrations and fee tracking.

## Tech Stack

- Next.js (App Router) · React 19 · TypeScript
- MongoDB + Mongoose
- NextAuth for Authentication
- Local filesystem storage for videos, thumbnails and receipts
- Tailwind CSS · PWA (service worker + manifest)

## Configuration

Copy `env.example` to `.env` and fill in the values. The most important optional section is **Branding** — set `NEXT_PUBLIC_SITE_NAME`, `SUPPORT_EMAIL`, contact details and payment account numbers there. Everything falls back to generic defaults, so the app runs out of the box.

## Development

```bash
pnpm install
pnpm dev
```

Requires a local MongoDB instance (`mongodb://localhost:27017/courses-db` by default) and a writable `LOCAL_STORAGE_DIR`.

See `AGENTS.md` for architecture notes and `MIGRATION.md` for VPS deployment and backup guidance.
