# Express Cron Pinger

A simple **Express.js** app with a scheduled **cron job** that pings a target URL every 2 seconds using **axios**.  
This can be useful for keeping services awake (like free hosting on Render/Netlify/Heroku) or monitoring uptime.

---

## Features
- ⚡ Lightweight Express server
- ⏱️ Cron job runs every 2 seconds
- 🌍 Pings a configurable target URL
- 📝 Logs response status and timestamp to the console

---

## Tech Stack
- [Express](https://expressjs.com/)
- [node-cron](https://www.npmjs.com/package/node-cron)
- [axios](https://axios-http.com/)

---

## Installation

1. Clone the repo
   ```bash
   git clone https://github.com/your-username/express-cron-pinger.git
   cd express-cron-pinger
