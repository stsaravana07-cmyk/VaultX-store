# Deploy VaultX for free

This repository contains a Vite customer storefront, a Vite admin dashboard, and a Django API. `render.yaml` deploys all three on Render's free tier. Use a separate free PostgreSQL database such as Neon; Render free databases expire, so do not store the only copy of important data there. Free service limits can change and are not an uptime or backup guarantee.

## 1. Push this repository to GitHub

Create a GitHub repository and push the project. Keep `backend/.env` out of Git. The checked-in `.env.example` contains placeholders only.

## 2. Create a PostgreSQL database

Create a PostgreSQL project on Neon (or another PostgreSQL provider) and copy its pooled or direct connection string. It must be a `postgres://` or `postgresql://` URL. Keep it private.

## 3. Deploy the Render blueprint

In Render, choose **New → Blueprint**, connect the GitHub repository, and apply `render.yaml`. The blueprint creates `vaultx-api`, `vaultx-store`, and `vaultx-admin`.

Set these values in the Render service environment after the two static sites have URLs:

- API `DATABASE_URL`: the PostgreSQL connection string.
- API `CORS_ALLOWED_ORIGINS`: both exact static site origins, comma-separated, e.g. `https://vaultx-store.onrender.com,https://vaultx-admin.onrender.com`.
- API `CSRF_TRUSTED_ORIGINS`: the same two origins.
- Each frontend `VITE_API_BASE_URL`: `https://<your-api-service>.onrender.com/api/`.
- API `ALLOWED_HOSTS`: its Render hostname only, without scheme.

Changing frontend environment variables requires a redeploy so Vite can bake them into the static build. Confirm `https://<api-host>/health/` responds with `{"status":"ok"}`.

## 4. Create the first administrator

In the Render API service shell, run:

```sh
python manage.py createsuperuser
```

Use that account at `https://<admin-site>/`. Public registration creates customer accounts only. Do not put an admin password in Git, frontend variables, or `seed.py`.

## 5. Email, media and store content

The default deployment uses Django's console email backend. OTP messages appear in API logs, so email-based signup/reset is not usable by customers until SMTP is configured. To send mail, set the API `EMAIL_BACKEND` to `django.core.mail.backends.smtp.EmailBackend` and provide `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USE_TLS`, `EMAIL_USE_SSL`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, and `DEFAULT_FROM_EMAIL` as private environment variables from an SMTP provider.

Render free filesystems are ephemeral. This project stores uploaded media on local disk, so uploaded files can disappear after restart/redeploy. Before relying on uploads, change media storage to an object store or use durable externally hosted image URLs. Product records are not seeded automatically; add catalog content through the admin interface after creating the first admin.

## Local deployment settings

Both Vite apps default to `http://localhost:8000/api/` for local development. In deployment set `VITE_API_BASE_URL` to the public API URL ending in `/api/`. Django production requires `SECRET_KEY`, `DATABASE_URL`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `CSRF_TRUSTED_ORIGINS`; the Render blueprint supplies prompts/configuration for these.
