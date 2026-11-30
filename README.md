# RUNAK INFO

A responsive blue-and-black utility dashboard built for Vercel.

## Included tools
- Weather forecast
- BGMI public player lookup
- Free Fire public player lookup
- Basic public IP information
- Pinterest search
- Live cricket matches
- Cricket match search
- Public cricket player search

Privacy-invasive phone-number/person lookup, Telegram-ID-to-phone lookup, exact person tracking, and link-bypass features are intentionally not included.

## Deploy to Vercel
1. Download and extract this project.
2. Create a new GitHub repository and upload all files, keeping the `api` folder at the project root.
3. Sign in to Vercel and choose **Add New → Project**.
4. Import the GitHub repository.
5. Framework preset: **Other**. No build command is required.
6. Click **Deploy**.

You can also deploy with the Vercel CLI from this folder:
```bash
npm i -g vercel
vercel
```

## Local preview
Static frontend: open `index.html` in a browser. API requests require Vercel Functions, so deploy to Vercel to test live lookups.

## Important
- Third-party endpoints can change, rate-limit requests, or stop working.
- The project does not claim ownership of third-party APIs.
- IP geolocation is approximate and must not be used to identify or locate a person.
- Pinterest images and other media remain subject to their owners' rights and platform terms.
- Add rate limiting and abuse protection before making this public.
