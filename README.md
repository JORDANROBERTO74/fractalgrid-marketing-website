# 🌐 FractalGrid - AI-Powered IT Automation Platform

> Enterprise-grade landing page built with Next.js 14, Tailwind CSS, and Framer Motion

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-purple)

## ✨ Features

### 🎨 **UI/UX Excellence**
- ✅ **Scroll-triggered animations** with Intersection Observer
- ✅ **Counter animations** with smooth easing
- ✅ **Form validation** with real-time feedback
- ✅ **Sticky navigation** with dynamic styling
- ✅ **Smooth scroll** between sections
- ✅ **WCAG 2.1** accessibility compliant
- ✅ **Responsive design** (mobile-first)
- ✅ **Dark theme** with sage green accents

### 🚀 **Performance**
- ⚡ **60fps animations** with CSS transforms
- ⚡ **Lazy loading** with `triggerOnce`
- ⚡ **Optimized images** with Next.js Image
- ⚡ **Code splitting** by route
- ⚡ **Font optimization** with next/font

### ♿ **Accessibility**
- 🎯 **Keyboard navigation** fully supported
- 🎯 **ARIA labels** on all interactive elements
- 🎯 **Focus states** clearly visible
- 🎯 **Screen reader** optimized
- 🎯 **Semantic HTML** throughout

## 📦 Tech Stack

### Core
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4
- **Components:** shadcn/ui + Radix UI

### Animation & Effects
- **Framer Motion** 12.4 - Complex animations
- **React Intersection Observer** - Scroll triggers
- **React Hook Form** 7.71 - Form validation

### UI Components
- **Lucide React** - Icon system
- **Material Symbols** - Google icons
- **Plus Jakarta Sans** - Display font
- **Inter** - Body font

## 🎯 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd forethought-marketing-website

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── animated/           # Animation components
│   │   ├── FadeInSection.tsx
│   │   └── CounterAnimation.tsx
│   ├── forms/              # Form components
│   │   └── EmailCaptureForm.tsx
│   ├── navigation.tsx      # Main navigation
│   └── theme-provider.tsx  # Theme management
├── hooks/
│   └── useScrollAnimation.ts  # Custom hooks
└── lib/
    └── utils.ts            # Utility functions
```

## 🎨 Design System

### Colors
```css
--navy-900: #0b1720   /* Primary dark */
--navy-800: #132330   /* Secondary dark */
--sage-200: #d3f0d3   /* Accent light */
--sage-500: #4ade80   /* Accent primary */
--accent-purple: #8b5cf6  /* Highlight */
```

### Typography
- **Display:** Plus Jakarta Sans (300-800)
- **Body:** Inter (300-700)

### Spacing
- Base unit: 4px (Tailwind default)
- Section padding: `py-24 md:py-32`
- Container: `max-w-7xl mx-auto px-6 lg:px-8`

## 🔧 Key Components

### FadeInSection
Scroll-triggered fade-in animation with customizable direction and delay.

```tsx
<FadeInSection delay={0.1} direction="up">
  <YourComponent />
</FadeInSection>
```

**Props:**
- `delay` - Animation delay in seconds
- `direction` - Animation direction (up/down/left/right)
- `className` - Additional CSS classes

### CounterAnimation
Animated number counting with easing.

```tsx
<CounterAnimation 
  end={15} 
  suffix="x" 
  duration={2000} 
/>
```

**Props:**
- `end` - Target number
- `suffix` - Text after number (%, x, etc.)
- `prefix` - Text before number ($, etc.)
- `duration` - Animation duration in ms
- `decimals` - Decimal places

### EmailCaptureForm
Form with real-time validation and state management.

```tsx
<EmailCaptureForm />
```

**Features:**
- Email validation with regex
- Loading, success, error states
- Animated transitions
- Accessibility compliant

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
```

## 🎬 Animations

### Scroll Animations
- **Trigger:** Intersection Observer (10% threshold)
- **Duration:** 600ms
- **Easing:** cubic-bezier(0.25, 0.4, 0.25, 1)
- **Direction:** up, down, left, right

### Counter Animations
- **Trigger:** Viewport entry (30% threshold)
- **Duration:** 2000ms
- **Easing:** easeOutExpo
- **Format:** Prefix + Number + Suffix

### Hover Effects
- **Scale:** 1 → 1.05
- **Translate:** 0 → -5px
- **Shadow:** soft → xl
- **Duration:** 300ms

## 🔗 Navigation

### Section IDs
```
#hero       - Hero section
#solutions  - Value props
#products   - Metrics
#agents     - Demo video
#resources  - Multi-agent system
#pricing    - Customer stories
```

### Smooth Scroll
```tsx
// Automatic smooth scroll with offset
<a href="#solutions">Solutions</a>
```

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Environment Variables

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=
```

## 📊 Performance Metrics

### Lighthouse Scores (Target)
- **Performance:** 95+
- **Accessibility:** 100
- **Best Practices:** 95+
- **SEO:** 100

### Core Web Vitals
- **LCP:** < 2.5s
- **FID:** < 100ms
- **CLS:** < 0.1

## ♿ Accessibility Features

- ✅ Keyboard navigation
- ✅ ARIA labels on all interactive elements
- ✅ Focus indicators
- ✅ Screen reader support
- ✅ Semantic HTML
- ✅ Color contrast (WCAG AA)
- ✅ Alt text on images
- ✅ Error messages accessible

## 🎨 Customization

### Change Colors

Edit `tailwind.config.ts`:

```ts
colors: {
  navy: {
    900: "#your-color",
  },
  sage: {
    200: "#your-color",
  },
}
```

### Change Fonts

Edit `src/app/layout.tsx`:

```ts
const yourFont = Your_Font({
  subsets: ["latin"],
  variable: "--font-your-font",
});
```

### Add Sections

1. Create section in `src/app/page.tsx`
2. Add ID for navigation
3. Wrap with `FadeInSection` for animation
4. Add to navigation items

## 📝 License

MIT License - feel free to use for your projects!

## 🤝 Contributing

Contributions welcome! Please read the contributing guidelines first.

## 📧 Support

For issues and questions, please open a GitHub issue.

---

**Built with ❤️ using Next.js 14 and Framer Motion**

