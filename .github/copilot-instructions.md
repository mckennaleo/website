# Copilot Instructions - Opera Singer Website

## Project Overview

This is a Next.js-based personal website for an opera singer, built with TypeScript and Tailwind CSS. The site features a homepage with hero section, biography page, portfolio of performances, photo gallery, upcoming events calendar, and a contact form.

## Tech Stack

- **Framework**: Next.js 16.2.4 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Linting**: ESLint
- **Package Manager**: npm

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── layout.tsx    # Root layout with Navigation and Footer
│   ├── page.tsx      # Home page with hero section
│   ├── globals.css   # Global styles
│   ├── bio/          # Biography page
│   ├── portfolio/    # Performance portfolio page
│   ├── gallery/      # Photo gallery page
│   ├── events/       # Upcoming events page
│   ├── contact/      # Contact form page
│   └── api/          # API routes
│       └── contact/  # Contact form endpoint
├── components/       # Reusable React components
│   ├── Navigation.tsx
│   └── Footer.tsx
└── public/          # Static assets (place photos here)

Configuration Files:
- next.config.ts     # Next.js configuration
- tsconfig.json      # TypeScript configuration
- tailwind.config.ts # Tailwind CSS theming
- postcss.config.js  # PostCSS configuration
- .eslintrc.json     # ESLint configuration
- package.json       # Dependencies and scripts
```

## Key Features

1. **Responsive Design**: Mobile-first approach using Tailwind CSS
2. **Navigation**: Fixed navigation bar with mobile hamburger menu
3. **Contact Form**: Functional form with client-side validation
4. **API Endpoint**: `/api/contact` for form submissions
5. **Static Generation**: Pages are pre-rendered for optimal performance

## Customization Guide

### Update Personal Information

Edit these files to personalize the website:

1. **src/app/page.tsx** - Home page hero section
2. **src/app/bio/page.tsx** - Biography and background
3. **src/app/portfolio/page.tsx** - Performance history
4. **src/app/events/page.tsx** - Upcoming events
5. **src/app/contact/page.tsx** - Contact information

### Add Photos

1. Create `/public/gallery` folder
2. Add high-resolution images there
3. Update gallery page to import and display images using Next.js Image component

### Configure Contact Form

The form currently logs to console. To enable email delivery:

1. Install email service: `npm install nodemailer`
2. Add environment variables to `.env.local`
3. Update `/src/app/api/contact/route.ts` with email logic

## Development Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Build for production
npm start        # Run production server
npm run lint     # Run ESLint
```

## Important Notes

- The contact form uses in-memory storage; replace with database in production
- Update social media links throughout the site
- Replace all placeholder text `[Singer Name]` with actual name
- Performance images should be optimized before upload
- Consider adding rate limiting and spam protection to contact form

## Common Tasks

**Update navigation items**: Edit `/src/components/Navigation.tsx`

**Change colors/theme**: Modify `/tailwind.config.ts`

**Add new pages**: Create folder in `/src/app/[page-name]/` with `page.tsx`

**Add API routes**: Create files in `/src/app/api/[route-name]/route.ts`

## Deployment

Recommended: Deploy to Vercel for seamless Next.js integration
- Push to GitHub
- Connect repository on vercel.com
- Automatic deployments on push

## Performance Tips

- Images should be under 100KB (use optimization tools)
- Use Next.js Image component for all photos
- Lazy load gallery images
- Consider CDN for video content

## Browser Compatibility

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancement Ideas

- Newsletter subscription
- Blog/news section
- Video gallery
- Performance reviews/testimonials
- Press kit downloads
- Multiple language support
- Dark mode toggle

## Troubleshooting

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Build errors?** Clear cache:
```bash
rm -rf .next node_modules
npm install && npm run build
```

**Styles not applying?** Rebuild Tailwind:
```bash
npm run dev -- --clear-cache
```

## Resources

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs
- React: https://react.dev
