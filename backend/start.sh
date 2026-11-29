#!/usr/bin/env bash
set -o errexit
python manage.py migrate
gunicorn superhero_backend.wsgi:application --bind 0.0.0.0:${PORT:-8000}
