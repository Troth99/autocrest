<div align="center">

# AutoCrest

**Your vehicles. Your records. One garage.**

A vehicle management web application for keeping vehicle details, photos, mileage, and service records together — built with drivers across Europe in mind.

![Status: In Development](https://img.shields.io/badge/Status-In_Development-A69AE8?style=for-the-badge)
![Next.js 16](https://img.shields.io/badge/Next.js-16-111827?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Supabase](https://img.shields.io/badge/Supabase-1C2035?style=for-the-badge&logo=supabase&logoColor=3FCF8E)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)

[Open AutoCrest](https://autocrest-web.vercel.app/) · [Features](#features) · [Roadmap](#roadmap)

</div>

---

## A home for everything your car needs

When was the last oil change? What mileage was recorded? Which service comes next?
AutoCrest keeps those answers in one personal garage, with saved vehicle details,
maintenance records, photos, and on-page service reminders.

## Features

| | What you can do |
| --- | --- |
| 🚗 **Your garage** | Add cars, choose a primary vehicle, and search by make, model, nickname, or plate. |
| 🔧 **Service history** | Record maintenance and repairs, including parts, labour, fluids, warranties, and next-service dates or mileage. |
| 📸 **Scan to fill** | Use Gemini to read registration documents and odometer photos, then review the extracted values before saving. |
| 🛣️ **Mileage** | Record readings, corrections, and odometer replacements. |
| 🖼️ **Vehicle photos** | Upload and manage photos stored privately in Supabase Storage. |
| 📄 **PDF reports** | Download a vehicle summary with specifications, registration, purchase details, and current mileage. |
| 🔐 **Your account** | Manage your profile and avatar, recover your password, and set up authenticator-based two-factor authentication. |

Responsive layouts and light, dark, and system themes keep your garage comfortable
on a phone or desktop.

> **In progress:** standalone expenses. The entry form and save service are present,
> but the form is not connected yet. Maintenance reminders currently appear on the
> vehicle page; email and push notifications are planned.

## Built with

| Layer | Tools |
| --- | --- |
| App and backend | Next.js 16 (App Router), React 19, TypeScript, Server Actions |
| UI | Tailwind CSS 4, Base UI, Lucide |
| Data and accounts | Supabase Auth, PostgreSQL, Supabase Storage |
| Validation | Zod |
| Document and odometer scanning | Google Gemini |
| Reports | React PDF, bundled Noto Sans fonts for Cyrillic support |

## Inside the project

```text
src/
  app/          Routes, layouts, and API endpoints
  features/     Auth, garage, profile, and marketing
  shared/       Reusable UI, styles, hooks, and helpers
  lib/          Supabase and infrastructure
supabase/       SQL utilities and migrations
docs/           Deployment and password recovery
```

Feature services handle server data operations. Server Components load page data;
Client Components provide interactive forms, uploads, and previews.

## Roadmap

- **Ownership costs:** connect expense saving, then add fuel entries and cost summaries.
- **Maintenance:** service editing and deletion, standalone reminders, and notifications.
- **Documents:** storage, insurance, and inspection tracking.
- **More garage tools:** additional vehicle types and tyre-set management.
- **Portability:** service history in PDF reports and broader data export.

Some visible controls are previews of planned features. PDF reports currently
include vehicle details and current mileage, rather than a full service history.
Account deletion is not yet available.

## More details

[Deployment](docs/deployment.md) · [Password recovery](docs/password-recovery.md) ·
[Shared style catalog](src/shared/styles/README.md) · [MIT License](LICENSE)

GitHub Actions runs checks before Vercel deployment. Database migrations are applied
separately; saving a migration file does not update Supabase.
