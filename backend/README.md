# Backend

Install dependencies with `npm install`, set a strong, unique `JWT_SECRET` in
the environment, then start the server with `node index.js`.

For PowerShell, set the variable for the current terminal with:

```powershell
$env:JWT_SECRET = "<your-secret>"
```

Do not commit the secret to the repository. The backend also expects MongoDB
to be available at `mongodb://127.0.0.1:27017/code5`.
