This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000/featherballs](http://localhost:3000/featherballs) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

## Server Credentials

Backend API credentials are only used by Next.js API routes. Configure them in the server environment; do not import or bundle plaintext credentials into client components.

Required:

```bash
FEATHERBALLS_API_USERNAME=
FEATHERBALLS_API_PASSWORD=
```

Optional overrides:

```bash
FEATHERBALLS_LOGIN_API_URL=
FEATHERBALLS_VERIFY_TOKEN_API_URL=
FEATHERBALLS_JOB_STATUS_API_URL=
FEATHERBALLS_WEATHER_API_URL=
FEATHERBALLS_UNIFI_EVENTS_API_URL=
FEATHERBALLS_NVR_CLIPS_API_URL=
```

Legacy `FUZZBALLS_*` variables remain supported during the production transition.

## Admin sign-in

`/admin` and the `PATCH` routes behind its switches require a staff account.
Sign-in uses the `portfolioAuthToken` cookie shared by the other
bengarlock.com apps, and every request checks the token with the backend.
For a local production build over HTTP, set `AUTH_COOKIE_SECURE=false` and
`AUTH_COOKIE_DOMAIN=`.

## Voyager stream operations

Voyager bridges two UniFi Protect RTSPS streams into HLS with
`ffmpeg-run.service` and `ffmpeg-roost.service`. Operational files live under
`ops/`.

- FFmpeg uses systemd's native bounded restart backoff, from 5 seconds up to
  5 minutes. A long Protect outage therefore cannot create a restart storm or
  permanently trip systemd's start limit.
- `fuzzballs-stream-monitor.timer` observes service state, playlist freshness,
  and Protect port `7441`. It records transitions such as `healthy`,
  `upstream_unavailable`, `recovering`, and `local_service_unavailable`.
- The monitor never restarts FFmpeg, Nginx, gunicorn, or another local service.
  FFmpeg recovery belongs to systemd.
- `ops/install_voyager_stream_monitor.sh` removes the obsolete root-cron
  detector from service, moves its two scripts into a timestamped backup under
  `/var/backups`, and installs the systemd drop-ins and timer.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
