# 455-final: Secure Contacts Book App

## Overview
This is a containerized Node.js application that manages a contacts book with full CRUD (Create, Read, Update, Delete) functionality. The app uses an SQLite database and is served over HTTPS using a self-signed certificate.

## Tech Stack
- **Backend:** Node.js & Express
- **Database:** SQLite (In-memory)
- **Testing:** Vitest & Supertest
- **Security:** Trivy Scanner & OpenSSL
- **DevOps:** Docker & Docker Compose

## Installation & Setup
1. **Install Dependencies:**
   ```bash
   npm install