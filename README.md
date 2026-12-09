# Tip Jar

Throwaway repo for a Vibe Test live proof. `npm run build && npm start` (port 3000, no dependencies).

The server emails receipts over SMTP (`SMTP_HOST`, `SMTP_PORT`, `MAIL_FROM`) and reads the USD→EUR rate from the rates API (`RATES_API_URL`, default https://api.frankfurter.app) with `RATES_API_KEY`.
