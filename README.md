# Pranit Rathkanthiwar - Personal Portfolio

A modern, responsive personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, dark/light mode toggle, and is optimized for deployment on Vercel.

## Features

- ✨ **Modern Design** - Clean, professional, and beautiful UI
- 🌓 **Dark/Light Mode** - Smooth theme toggle with persistent storage
- 🎨 **Smooth Animations** - Framer Motion powered animations throughout
- 📱 **Responsive** - Mobile-first design that works on all devices
- ⚡ **Performance** - Optimized with Next.js App Router
- 🚀 **Vercel Ready** - One-click deployment to Vercel
- ♿ **Accessible** - WCAG compliant and semantic HTML

## Sections

- **Hero** - Engaging landing section with CTA buttons
- **About** - Professional introduction and quick stats
- **Skills** - Organized by category with tags
- **Education** - Timeline of academic achievements
- **Projects** - Showcase of featured work
- **Contact** - Contact methods and contact form

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

### Update Personal Information

Edit the content in each component file:
- `app/page.tsx` - Main page structure
- `components/Footer.tsx` - Social links and contact info
- `components/sections/About.tsx` - About section content
- `components/sections/Education.tsx` - Education details
- `components/sections/Projects.tsx` - Project showcase
- `components/sections/Contact.tsx` - Contact information

### Change Colors

Edit `tailwind.config.js` to modify the Indigo color scheme:
```js
colors: {
  indigo: {
    // Modify these values
  }
}
```

### Add Projects

Update the `projects` array in `components/sections/Projects.tsx`:
```tsx
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    tech: ['React', 'Node.js'],
    link: 'https://project-url.com',
    github: 'https://github.com/username/project',
  },
  // Add more projects
];
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect it's a Next.js project
5. Click Deploy - that's it!

### Environment Variables

No environment variables are required for basic deployment, but if you add backend features, create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=your_api_url
```

## Build for Production

```bash
npm run build
npm start
```

## File Structure

```
portfolio/
├── app/
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   ├── globals.css        # Global styles
│   └── providers.tsx      # Theme provider
├── components/
│   ├── Navigation.tsx     # Header/Navigation
│   ├── Footer.tsx         # Footer
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Education.tsx
│       ├── Projects.tsx
│       └── Contact.tsx
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Images are optimized with Next.js Image component
- Code-splitting is automatic in Next.js
- All animations use GPU acceleration
- CSS is purged in production

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, feel free to reach out!

---

**Made with ❤️ by Pranit Rathkanthiwar**
