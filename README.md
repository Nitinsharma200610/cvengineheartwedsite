# CVengine HeartMonitor
- `frontend/`  React website
- `backend/`   Python FastAPI (OTP, MongoDB, emails)

## Run on your laptop (needs Node.js and Python 3.10+)
    cd backend
    python -m venv .venv
    .venv\Scripts\python -m pip install -r requirements.txt
    copy .env.example .env        (fill it)
    .venv\Scripts\python check.py
    cd ..\frontend
    npm install
    copy .env.example .env
    cd ..
    npm run dev

API docs: `/docs` on the backend port.

## Where to change things
- Email design: `backend/app/emails.py`
- OTP timing and API: `backend/app/routes.py`
- Website text: `frontend/src/data/siteContent.js`

## Live on AWS
Frontend: set `VITE_API_URL` to the backend address, `npm run build`, upload `dist/` to S3 + CloudFront or Amplify.
Backend (EC2): install requirements and run `python run.py` under systemd, with Nginx and HTTPS in front.
Set `CLIENT_ORIGIN` to the website address, `TRUST_PROXY=1`, and `DOCS_ENABLED=false` if docs should be private.
Allow the server IP in MongoDB Atlas. Block the backend port from the internet so only Nginx can reach it.
