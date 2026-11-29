# VaultX — Superhero Collectibles Store

VaultX is a full-stack e-commerce application for browsing and purchasing superhero collectibles. It combines a customer storefront, a separate administration interface, and a Django REST API for authentication, products, orders, dashboard data, and support tickets.

## Key features

- Customer registration and login with JWT authentication
- Product catalog with categories, product details, cart, checkout, and wishlist flows
- Separate admin interface for store management and support tickets
- Django REST API with a custom user model and MySQL persistence
- OTP and welcome email templates for account workflows
- Product and support image/media handling

## Technologies

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS, Framer Motion
- **Admin frontend:** React, Vite, Axios, Tailwind CSS
- **Backend:** Python, Django, Django REST Framework, Simple JWT
- **Database:** MySQL with PyMySQL
- **Email:** Django SMTP email backend

## Screenshots

No standalone project screenshots are currently included in the repository. Add selected screenshots here when available.

## Prerequisites

- Python 3.10 or later
- Node.js and npm
- MySQL Server

## Run locally

For a free hosted deployment, see [DEPLOY.md](DEPLOY.md). The Render blueprint is [render.yaml](render.yaml).

### 1. Configure the backend

```powershell
cd backend
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` with local MySQL and email settings. Set a unique, randomly generated `SECRET_KEY`, database credentials, and (if using email features) SMTP credentials. The `.env` file is ignored by Git.

Create the MySQL database (if it does not already exist) and apply migrations:

```powershell
python setup_local_db.py
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The API runs at `http://localhost:8000/`.

### 2. Run the customer storefront

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

### 3. Run the admin frontend

In another terminal:

```powershell
cd admin-frontend
npm install
npm run dev
```

Both Vite apps currently call the API at `http://localhost:8000/api/`. Start the backend before using either frontend.

## Environment variables

Copy `backend/.env.example` to `backend/.env` and replace placeholders locally:

| Variable | Purpose |
| --- | --- |
| `SECRET_KEY` | Django and JWT signing key; use a unique random value |
| `DEBUG` | Django debug mode (`True` for local development) |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD` | MySQL database name and credentials |
| `DB_HOST`, `DB_PORT` | MySQL host and port |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Optional admin seed account; required only when running `backend/seed.py` |
| `SEED_CUSTOMER_EMAIL`, `SEED_CUSTOMER_PASSWORD` | Optional customer seed account; required only when running `backend/seed.py` |
| `EMAIL_BACKEND`, `EMAIL_HOST`, `EMAIL_PORT` | Email backend and SMTP server |
| `EMAIL_USE_TLS`, `EMAIL_USE_SSL` | SMTP transport options |
| `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD` | SMTP account credentials |
| `DEFAULT_FROM_EMAIL` | Sender address shown on outgoing email |

The backend also supports `DATABASE_URL` when `dj-database-url` is installed. For non-MySQL URLs, install the database driver required by that database service; production deployment dependencies are configured separately from the local MySQL setup.

Never commit `.env` or real credentials. Configure production values through the deployment platform's secret environment settings and disable debug mode in production.

## Project structure

```text
admin-frontend/  React administration interface
backend/         Django REST API, app modules, migrations, and email templates
frontend/        React customer storefront
templates/       Shared product and promotional media assets
```

## Future improvements

- Configure the API base URL per environment instead of hardcoding localhost
- Add automated backend and frontend test coverage
- Document production deployment and production-grade media storage
- Add optimized, properly licensed project screenshots
- Add API schema documentation and CI checks
