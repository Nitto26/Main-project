#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
npm --prefix frontend ci
npm --prefix frontend run build
python backend/manage.py collectstatic --no-input
python backend/manage.py migrate --no-input
