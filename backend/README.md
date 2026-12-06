# Backend

Install dependencies with `npm install`, copy `.env.example` to `.env`, set a
strong, unique `JWT_SECRET` in `.env`, then start the server with
`node index.js`.

For PowerShell, create the local environment file with:

```powershell
Copy-Item .env.example .env
```

Keep `.env` and private key files out of Git. The backend also expects MongoDB
to be available at `mongodb://127.0.0.1:27017/code5`.
