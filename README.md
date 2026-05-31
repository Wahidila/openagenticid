# OpenAgentic.id Homepage Redesign

Redesign homepage untuk [OpenAgentic.id](https://openagentic.id/) - platform AI API proxy untuk developer Indonesia.

## 🎨 Design System

### Style
- **Dark Mode OLED** - Developer-centric, modern, tech vibes
- **Colors**: Deep navy (#0F172A), accent green (#22C55E), pro purple (#A855F7)
- **Typography**: Space Grotesk (headings) + DM Sans (body) + JetBrains Mono (code)

### UI/UX Guidelines
- WCAG AA accessibility compliant
- Mobile-first responsive design
- Smooth animations (150-300ms)
- Keyboard navigation support
- Reduced motion support
- SEO optimized with structured data

## 📁 Struktur File

```
E:\landingpage\
├── index.html              # Main homepage (13 sections)
├── css/
│   ├── variables.css       # Design tokens
│   ├── reset.css          # CSS reset
│   ├── global.css         # Base styles & utilities
│   ├── navbar.css         # Sticky navbar
│   ├── hero.css          # Hero section
│   ├── social-proof.css  # Stats & logos
│   ├── features.css      # Bento grid features
│   ├── how-it-works.css  # 3 steps
│   ├── models.css        # Model showcase
│   ├── compatibility.css # Tool integrations
│   ├── pricing.css       # Pricing cards
│   ├── comparison.css    # Comparison table
│   ├── testimonials.css  # Testimonials
│   ├── faq.css          # FAQ accordion
│   ├── final-cta.css    # Final CTA
│   ├── footer.css       # Footer
│   └── responsive.css   # Mobile optimizations
├── js/
│   ├── main.js          # Navbar & mobile menu
│   ├── observer.js      # Scroll reveal animations
│   ├── counter.js       # Stats counter
│   ├── tabs.js          # Tab switching & filters
│   └── faq.js          # FAQ accordion
└── images/
    ├── logos/          # Provider logos
    └── icons/          # UI icons
```

## 🚀 Sections (13 Total)

1. **Navbar** - Sticky, transparent→solid on scroll, mobile menu
2. **Hero** - Value proposition + animated code preview
3. **Social Proof** - Stats (37+ models, 6+ providers, Rp 0 start)
4. **Provider Logos** - Anthropic, Google, OpenAI, Zhipu AI, Moonshot, DeepSeek
5. **Features** - Bento grid: 6 key benefits
6. **How It Works** - 3 steps with visuals
7. **Models** - Filterable grid (37+ models, filter by provider/tier)
8. **Compatibility** - Tool integrations (Cursor, VS Code, etc.)
9. **Pricing** - 3 hero plans (Free, Harian 29K, Bulanan 129K)
10. **Comparison** - OpenAgentic.id vs OpenRouter vs Direct API
11. **Testimonials** - 3 developer testimonials
12. **FAQ** - 8 common questions (accordion)
13. **Final CTA** - "Klaim Token Gratis" + Telegram
14. **Footer** - Links, social, legal

## 🎯 Key Features

### Interactive Elements
- **Model filter tabs**: All / Free / Anthropic / OpenAI / Google / Others
- **Pricing toggle**: Bulanan / Harian
- **Tool compatibility tabs**: Cursor, VS Code, Kilo Code, etc.
- **Code copy buttons**: One-click copy with feedback
- **FAQ accordion**: Expandable with keyboard support
- **Scroll reveal**: Fade-in animations on scroll
- **Counter animation**: Stats count up on viewport entry

### Accessibility (WCAG AA)
- Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`)
- ARIA labels for interactive elements
- Keyboard navigation (Tab, Enter, Space, Escape)
- Skip-to-content link
- Focus indicators (2px accent)
- Color contrast 4.5:1 minimum
- `prefers-reduced-motion` support
- Screen reader friendly

### SEO
- Single `<h1>` per page
- Meta description optimized
- Open Graph + Twitter Card
- JSON-LD structured data (Organization, FAQPage)
- Semantic markup
- Alt text on images
- Canonical URL

### Performance
- Critical CSS inline strategy
- Lazy loading for below-fold content
- IntersectionObserver for scroll animations
- Minimal JS (< 10KB total)
- No external dependencies (vanilla JS)
- SVG icons (inline)
- Font preload

## 💻 Preview

### Cara Preview Lokal

**Windows PowerShell:**
```powershell
# Serve dengan Python
python -m http.server 8000

# Atau dengan Node.js
npx serve .

# Lalu buka browser ke:
# http://localhost:8000
```

**Atau langsung:**
```
Buka file index.html di browser
```

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Customization

### Change Colors
Edit `css/variables.css`:
```css
:root {
  --color-accent: #22C55E;        /* Primary accent */
  --color-accent-hover: #16A34A;  /* Hover state */
  --color-background: #0F172A;    /* Background */
  --color-text: #F8FAFC;          /* Primary text */
  /* ... */
}
```

### Change Models
Edit `index.html` > `#models-list` section. Each model card:
```html
<div class="model-card" data-provider="anthropic" data-tier="free">
  <div class="model-card-logo">...</div>
  <div class="model-card-info">
    <div class="model-card-name">Model Name</div>
    <div class="model-card-provider">Provider</div>
  </div>
  <span class="model-card-badge free">FREE</span>
</div>
```

### Change Pricing
Edit `index.html` > `.pricing-card` section. Update:
- Plan name
- Price amount
- Features list
- CTA button link

## 📱 Responsive Breakpoints

- **Mobile S**: 375px
- **Mobile L**: 425px
- **Tablet**: 768px
- **Laptop**: 1024px
- **Desktop**: 1280px
- **Wide**: 1440px+

## 🔧 Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern features (Grid, Flexbox, Custom Properties)
- **Vanilla JavaScript** - No dependencies
- **Google Fonts** - Space Grotesk, DM Sans, JetBrains Mono
- **Lucide Icons** - SVG inline (via Heroicons alternative)

## 📊 Performance Metrics (Target)

- **Lighthouse Score**: 95+
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Total Blocking Time**: < 200ms

## 🚀 Deployment

### Netlify
```bash
# Drag & drop folder ke Netlify
# Atau connect Git repo
```

### Vercel
```bash
vercel deploy
```

### GitHub Pages
```bash
# Push ke GitHub repo
# Enable Pages di Settings > Pages
```

### Custom Server
```bash
# Upload semua file ke server
# Pastikan index.html ada di root
```

## 📝 TODO / Future Improvements

- [ ] Add real provider logos (SVG files)
- [ ] Implement actual pricing data from API
- [ ] Add more testimonials with real photos
- [ ] Create OG image (1200x630px)
- [ ] Add analytics tracking
- [ ] Implement newsletter signup
- [ ] Add blog/news section
- [ ] Create separate pages (Pricing, Docs, Models)
- [ ] Add dark/light mode toggle
- [ ] Implement contact form

## 🤝 Credits

- **Design System**: UI/UX Pro Max skill
- **Fonts**: Google Fonts
- **Icons**: Lucide / Heroicons
- **Inspiration**: OpenRouter, Together AI, modern SaaS landing pages

## 📄 License

Internal project for OpenAgentic.id

---

**Built with 💚 for Indonesian developers**
