# Paul Bacodio - Portfolio

Information Systems professional portfolio. Static site ready for Vercel deployment.

## Project Structure

```
portfolio/
├── index.html          # Main page
├── styles.css          # Styles
├── script.js           # Scripts (GSAP, Lottie, etc.)
├── vercel.json         # Vercel config
├── images/             # Profile & project images
│   ├── profile.png     # Hero profile photo
│   ├── about.jpg       # About section image
│   ├── project1.jpg
│   ├── project2.jpg
│   └── project3.jpg
├── icons/              # Lottie JSON animations
│   ├── fb.json         # Facebook icon (contact)
│   ├── telegram.json   # Messenger & Email icons (contact)
│   ├── lottieflow-404-12-4-FFFFFF-easey.json
│   ├── lottieflow-cta-05-1-FFFFFF-easey.json
│   ├── lottieflow-ecommerce-14-10-FFFFFF-easey.json
│   └── lottieflow-scrolling-09-2-FFFFFF-easey.json
└── videos/             # Background videos
    ├── steam-chan-of-world-of-warships.1920x1080.mp4   (light mode)
    └── torn-mask-of-fate.1920x1080.mp4                 (dark mode)
```

## Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New** → **Project**
3. Import your portfolio folder (or connect GitHub)
4. Set **Root Directory** to `portfolio` if deploying from parent folder
5. Leave **Build Command** and **Output Directory** empty
6. Click **Deploy**

No build command needed — it's a static site.

## Before Deploy Checklist

- [ ] `images/profile.png` - Your profile photo
- [ ] `images/about.jpg` - About section image (optional)
- [ ] `images/project1.jpg`, `project2.jpg`, `project3.jpg` - Project thumbnails (optional; placeholders used if missing)
- [ ] `videos/` - Both video files for background (light + dark mode)
