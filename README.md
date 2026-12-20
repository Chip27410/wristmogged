# wristmogged.com

The Wrist Mog Crisis Line, a parody site.

- `index.html` is the main site (deployed on Vercel)
- `wall/` is the public Wall of Mogs; `admin/` is the moderation page
- `api/` has the upload, wall and moderation functions (Vercel Blob storage; needs the ADMIN_KEY env var)
- `hotline/` has the Twilio TwiML call scripts
