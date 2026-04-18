# Opera Singer Personal Website

A modern, responsive website built with Next.js for professional opera singers. Features include biography, portfolio, photo gallery, event calendar, and contact form.

## Features

- **Home Page**: Eye-catching hero section with call-to-action buttons
- **Bio Page**: Comprehensive biography section with professional background
- **Portfolio**: Complete list of performances and roles
- **Photo Gallery**: Display performance photos (6 slots for images)
- **Events Calendar**: Upcoming performances and events
- **Contact Form**: Professional contact form with validation
- **Responsive Design**: Mobile-friendly layout using Tailwind CSS
- **Clean Navigation**: Easy-to-use navigation menu

## Tech Stack

- **Framework**: Next.js 16.2.4 with TypeScript
- **Styling**: Tailwind CSS 3.4
- **Language**: TypeScript
- **Linting**: ESLint
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed

### Installation

1. Navigate to the project directory:
```bash
cd /Users/leomckenna/Coding/Website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── bio/
│   │   └── page.tsx        # Biography page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio/performances page
│   ├── gallery/
│   │   └── page.tsx        # Photo gallery page
│   ├── events/
│   │   └── page.tsx        # Upcoming events page
│   ├── contact/
│   │   └── page.tsx        # Contact form page
│   └── api/
│       └── contact/
│           └── route.ts    # Contact form API endpoint
├── components/
│   ├── Navigation.tsx      # Main navigation component
│   └── Footer.tsx          # Footer component
public/                     # Static assets (add photos here)
```

## Customization

### Update Singer Information

1. **Home Page** (`src/app/page.tsx`):
   - Replace `[Singer Name]` with actual name
   - Update the tagline (e.g., "Soprano / Professional Opera Singer")
   - Update social media links

2. **Bio Page** (`src/app/bio/page.tsx`):
   - Replace placeholder text with actual biography
   - Update notable roles and awards
   - Add education information

3. **Portfolio Page** (`src/app/portfolio/page.tsx`):
   - Update the `performances` array with actual performances
   - Add or remove performance entries

4. **Events Page** (`src/app/events/page.tsx`):
   - Update the `events` array with upcoming performances
   - Add ticket URLs

5. **Contact Page** (`src/app/contact/page.tsx`):
   - Update email address and phone number
   - Update social media links

### Add Photos

1. Place high-resolution photos in the `public/gallery` folder
2. Update `src/app/gallery/page.tsx` to display the images using Next.js Image component
3. Example:
```tsx
import Image from "next/image";

<Image
  src="/gallery/photo1.jpg"
  alt="Performance photo"
  width={400}
  height={400}
/>
```

### Setup Contact Form

The contact form currently logs submissions to the console. To make it fully functional:

1. **Email Service Integration** (recommended: SendGrid, Nodemailer):
```bash
npm install nodemailer
```

2. Add environment variables to `.env.local`:
```
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
```

3. Update `src/app/api/contact/route.ts` to send emails

### Update Navigation Links

Edit `src/components/Navigation.tsx` to add or modify navigation items.

## Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Styling

The site uses Tailwind CSS for styling. To customize colors and styles:

1. Edit `tailwind.config.ts` for theme configuration
2. Modify `src/app/globals.css` for global styles
3. Use Tailwind utility classes in components

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect your GitHub repository
4. Click "Deploy"
5. Vercel will automatically deploy on every push

### Deploy to Other Platforms

- **Netlify**: Similar process to Vercel
- **Traditional Hosting**: Build with `npm run build` and deploy the `.next` directory

## Performance Optimization

- Images are served efficiently via Next.js Image component
- Code splitting automatically handled by Next.js
- CSS is minified using Tailwind CSS
- Consider using `next/image` for all photos

## Security

- Form submissions are validated
- Environment variables for sensitive data
- Consider adding:
  - reCAPTCHA to contact form
  - Rate limiting on API endpoints
  - CSRF protection

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Future Enhancements

- [ ] Blog/News section
- [ ] Testimonials from conductors and colleagues
- [ ] Video gallery
- [ ] Email newsletter subscription
- [ ] Social media feed integration
- [ ] Performance reviews/press quotes
- [ ] Multiple language support

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Clear Build Cache
```bash
rm -rf .next
npm run build
```

### Module Not Found Errors
```bash
rm -rf node_modules
npm install
```

## Support & Maintenance

- Check Next.js documentation: [nextjs.org](https://nextjs.org)
- Tailwind CSS docs: [tailwindcss.com](https://tailwindcss.com)
- Report issues or request features in your project management system

## License

This project is private and for personal use only.

## Contact

For inquiries related to this website, contact the site administrator.
