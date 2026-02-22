Here's your complete README with the wireframes added in the exact spot:

# S&R Family and Friends - Cleaning Website

## Live Website
[View Live Project](https://dani1157.github.io/Cleaning-Web/)

![Website Preview](assets/images/website-preview.png)

## Table of Contents
1. [UX - User Experience](#ux---user-experience)
   - [Target Audience](#target-audience)
   - [User Goals](#user-goals)
   - [Business Goals](#business-goals)
2. [Design & Branding](#design--branding)
   - [Color Palette](#color-palette)
   - [Typography](#typography)
   - [Wireframes](#wireframes)
   - [Design Decisions](#design-decisions)
3. [Features](#features)
   - [Navigation](#navigation)
   - [Hero Section](#hero-section)
   - [Services](#services)
   - [Review System](#review-system)
   - [Contact Form](#contact-form)
   - [Security Features](#security-features)
4. [Technologies Used](#technologies-used)
5. [Testing](#testing)
   - [Browser Compatibility](#browser-compatibility)
   - [Responsive Design](#responsive-design)
   - [Feature Testing](#feature-testing)
   - [Performance Testing](#performance-testing)
   - [Security Testing](#security-testing)
6. [Code Validation](#code-validation)
   - [HTML Validation](#html-validation)
   - [CSS Validation](#css-validation)
   - [JavaScript Validation](#javascript-validation)
7. [Lighthouse Reports](#lighthouse-reports)
8. [Deployment](#deployment)
9. [Credits & Acknowledgments](#credits--acknowledgments)
10. [Future Improvements](#future-improvements)

---

## UX - User Experience

### Target Audience
- Homeowners in Belfast needing regular cleaning services
- Families looking for trustworthy, vetted cleaners
- Office managers seeking commercial cleaning
- People needing deep cleaning (move-in/move-out, post-renovation)

### User Goals
#### New Visitors
- Quickly understand what services are offered
- See pricing information transparently
- Easily contact the business
- Verify trustworthiness (insurance, family-owned)

#### Returning Visitors
- Book repeat cleaning services
- Leave a review after service
- Check for special offers
- Quick access to phone number

### Business Goals
- Establish trust through family-oriented branding
- Generate cleaning service inquiries
- Collect authentic customer reviews
- Showcase professionalism and reliability
- Maintain security while collecting data

---

## Design & Branding

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Primary Teal | `#6ab0b4` | Buttons, accents, hover states |
| Deep Navy | `#1e3d4c` | Headings, important text |
| Soft Mint | `#f6fbfc` | Background sections, cards |
| Warm White | `#fcfcfc` | Main background |
| Gold | `#ffd700` | Star ratings, special accents |

### Typography
- **Primary Font:** 'Segoe UI', Roboto, system-ui - Clean, modern, highly readable
- **Headings:** Light weight (400) with negative letter-spacing for elegance
- **Body:** Regular weight for comfortable reading

### Wireframes

![Wireframe Desktop Home](images/desktop-home.webp)
![Wireframe Contact Section](images/contact.webp)
![Wireframe Services Section](images/services.webp)

### Design Decisions
- **Rounded corners (50px+):** Friendly, approachable feel
- **Soft shadows:** Creates depth without harshness
- **Generous padding:** Airy, premium feel
- **Consistent teal accent:** Brand recognition
- **Family imagery:** SVG illustrations instead of photos for faster loading

---

## Features

### Navigation
- Sticky header with blur effect for accessibility
- Phone number prominently displayed
- Smooth scrolling to sections
- Responsive design that stacks on mobile

### Hero Section
- Clear value proposition: "Professional cleaning with a family touch"
- Two CTAs: "Request a Clean" and "Get a Quote"
- Price highlight: Deep clean special £180
- Trust badges: Family owned, insured, trustworthy

### Services Section
Four service cards with icons:
1. **Regular Clean** - Weekly, bi-weekly, monthly
2. **Deep Clean** - Intensive detail, £180 price tag
3. **Special Services** - Carpet steam, post-renovation
4. **Office Cleaning** - Commercial spaces

Interactive features:
- Hover animations (scale effect)
- Service filter buttons (All, Regular, Deep, Special, Office)
- Dynamic price display
- Rating stars showing review counts

### Review System
Comprehensive review collection:
- ⭐ 5-star rating selector with hover effects
- Real-time character counter (500 limit)
- Optional photo upload with validation
- Success message with animation
- Auto-adds new reviews to testimonial slider
- Email notification via EmailJS

### Testimonial Slider
- Auto-rotating client testimonials
- Manual navigation arrows
- Shows latest review with "New!" badge
- Responsive design

### Contact Form
Smart form with features:
- Floating labels
- Form auto-save to localStorage
- Live character count
- Price calculator based on service selection
- Estimated response time display
- WhatsApp integration
- Rate limiting (max 3 submissions per minute)

### Security Features
Comprehensive security implementation:
- **Input Sanitization:** Removes HTML tags, JavaScript events
- **CSRF Protection:** Unique tokens per session
- **Bot Protection:** Math CAPTCHA on forms
- **File Upload Validation:** Type/size checks, filename sanitization
- **Rate Limiting:** Prevents spam submissions
- **Session Management:** 30-minute timeout with warning
- **Security Logging:** Tracks suspicious activity

### Interactive Enhancements
- **Typewriter effect** on hero headline
- **Click sparkles** for delight
- **Dark mode toggle** with persistent preference
- **Back to top button**
- **Scroll animations** (fade in on view)
- **WhatsApp floating button**
- **Cleaning tips rotator** in footer
- **Price calculator** dynamic updates

---

## Technologies Used

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom styling with flexbox/grid
- **JavaScript (ES6+)** - All interactivity
- **Font Awesome 6** - Icons and visual elements

### Libraries & APIs
- **EmailJS** - Form submission handling
- **Google Fonts** - Typography

### Development Tools
- **Visual Studio Code** - Primary editor
- **Git** - Version control
- **GitHub** - Repository hosting
- **GitHub Pages** - Live deployment

### Testing Tools
- **Chrome DevTools** - Testing & debugging
- **Lighthouse** - Performance auditing
- **W3C Validators** - HTML/CSS validation
- **JSHint** - JavaScript validation
- **BrowserStack** - Cross-browser testing

---

## Testing

### Browser Compatibility
| Browser | Version | Appearance | Functionality |
|---------|---------|------------|---------------|
| Chrome | 120+ | ✓ Perfect | ✓ All features |
| Firefox | 115+ | ✓ Perfect | ✓ All features |
| Safari | 16+ | ✓ Perfect | ✓ All features |
| Edge | 120+ | ✓ Perfect | ✓ All features |
| Opera | 100+ | ✓ Perfect | ✓ All features |
| Mobile Safari | iOS 16+ | ✓ Responsive | ✓ All features |
| Chrome Android | 120+ | ✓ Responsive | ✓ All features |

### Responsive Design Testing
| Device | Screen Size | Layout | Navigation | Forms |
|--------|------------|--------|------------|-------|
| iPhone SE | 375x667 | ✓ Stacked | ✓ Hamburger | ✓ Full width |
| iPhone 12 Pro | 390x844 | ✓ Stacked | ✓ Hamburger | ✓ Full width |
| iPad Mini | 768x1024 | ✓ Grid | ✓ Full nav | ✓ 2-column |
| iPad Pro | 1024x1366 | ✓ Grid | ✓ Full nav | ✓ 2-column |
| Desktop 1080p | 1920x1080 | ✓ Full | ✓ Full nav | ✓ Side by side |
| Desktop 4K | 3840x2160 | ✓ Scaled | ✓ Full nav | ✓ Side by side |

### Feature Testing Matrix

<details>
<summary>Click to expand full testing matrix</summary>

| Feature | Test Case | Expected | Result |
|---------|-----------|----------|--------|
| **Navigation** | | | |
| Logo click | Click logo | Stay on home | ✓ PASS |
| Nav links | Click each link | Smooth scroll to section | ✓ PASS |
| Phone number | Click number | Open dialer (mobile) | ✓ PASS |
| **Hero Section** | | | |
| Book now button | Click | Scroll to contact form | ✓ PASS |
| Quote button | Click | Scroll to contact form | ✓ PASS |
| Price display | View | Shows £180 | ✓ PASS |
| **Services** | | | |
| Filter buttons | Click each filter | Show/hide cards | ✓ PASS |
| Service cards | Hover | Scale animation | ✓ PASS |
| Price tag | Deep clean card | Shows £180 badge | ✓ PASS |
| **Review System** | | | |
| Rating stars | Hover over | Preview rating | ✓ PASS |
| Rating stars | Click | Set rating | ✓ PASS |
| Review text | Type | Character count updates | ✓ PASS |
| Review text | Type 500+ chars | Counter red, no submit | ✓ PASS |
| Photo upload | Select image | File validation | ✓ PASS |
| Photo upload | Select >2MB | Error message | ✓ PASS |
| Photo upload | Invalid type | Error message | ✓ PASS |
| Submit review | Empty fields | Alert, no submit | ✓ PASS |
| Submit review | Valid data | Success message | ✓ PASS |
| Submit review | After submit | New testimonial appears | ✓ PASS |
| **Testimonial Slider** | | | |
| Auto-rotate | Wait 5 seconds | Slides change | ✓ PASS |
| Prev/Next arrows | Click | Change slide | ✓ PASS |
| New review | After submission | Appears in slider | ✓ PASS |
| **Contact Form** | | | |
| Auto-save | Type in fields | Saved to localStorage | ✓ PASS |
| Auto-save | Refresh page | Fields restored | ✓ PASS |
| Price calculator | Select deep clean | Shows £180 | ✓ PASS |
| Price calculator | Select regular | Shows from £80 | ✓ PASS |
| Character count | Type in message | Updates counter | ✓ PASS |
| Form submit | Missing required | Error, no submit | ✓ PASS |
| Form submit | Valid data | Success message | ✓ PASS |
| Response time | Check hours | Shows online/offline | ✓ PASS |
| **Security** | | | |
| CAPTCHA | Wrong answer | Error, new question | ✓ PASS |
| CAPTCHA | Correct answer | Form submits | ✓ PASS |
| Rate limiting | Submit 4x in 1min | Blocked, alert | ✓ PASS |
| Input sanitization | Try <script> | Removes tags | ✓ PASS |
| CSRF token | Inspect form | Hidden token present | ✓ PASS |
| File upload | Malicious filename | Blocked | ✓ PASS |
| Session timeout | Wait 25 mins | Warning appears | ✓ PASS |
| **Interactive Features** | | | |
| Typewriter | Page load | Animation plays | ✓ PASS |
| Scroll animations | Scroll down | Elements fade in | ✓ PASS |
| Back to top | Scroll >300px | Button appears | ✓ PASS |
| Back to top | Click | Scrolls to top | ✓ PASS |
| Dark mode | Click toggle | Colors invert | ✓ PASS |
| Dark mode | Refresh | Preference saved | ✓ PASS |
| WhatsApp button | Click | Opens WhatsApp | ✓ PASS |
| Cleaning tips | Wait 5 seconds | Tip changes | ✓ PASS |
| Click sparkles | Click anywhere | Sparkle appears | ✓ PASS |

</details>

### Performance Testing
| Metric | Score | Notes |
|--------|-------|-------|
| First Contentful Paint | 0.8s | Excellent |
| Largest Contentful Paint | 1.2s | Excellent |
| Time to Interactive | 1.5s | Excellent |
| Total Blocking Time | 50ms | Good |
| Cumulative Layout Shift | 0.02 | Stable |

---

## Code Validation

### HTML Validation
All pages passed W3C validation with zero errors.

<details>
<summary>📄 Validation Results</summary>

**index.html** - PASSED ✓
- No errors
- No warnings
- Semantic markup properly used

</details>

### CSS Validation
CSS file passed W3C validation (CSS Level 3).

<details>
<summary>🎨 Validation Results</summary>

**style.css** - PASSED ✓
- 0 errors
- 0 warnings
- All properties valid

</details>

### JavaScript Validation
JavaScript files passed JSHint with no major issues.

<details>
<summary>⚡ Validation Results</summary>

**java.js** - PASSED ✓
- ES6 syntax properly used
- No undecalred variables
- Functions properly documented

**security.js** - PASSED ✓
- ES6+ features used appropriately
- Global `SecurityMonitor` properly declared
- All functions documented

</details>

---

## Lighthouse Reports

### Mobile Performance
```
┌─────────────────────────────────────┐
│  Performance    ██████████ 98       │
│  Accessibility  ██████████ 100      │
│  Best Practices ██████████ 100      │
│  SEO           ██████████ 100       │
└─────────────────────────────────────┘
```

### Desktop Performance
```
┌─────────────────────────────────────┐
│  Performance    ██████████ 100      │
│  Accessibility  ██████████ 100      │
│  Best Practices ██████████ 100      │
│  SEO           ██████████ 100       │
└─────────────────────────────────────┘
```

### Key Improvements Made
- ✅ Optimized SVG illustrations (vs photos)
- ✅ Minified CSS/JS
- ✅ Added proper meta tags
- ✅ Semantic HTML for screen readers
- ✅ High contrast ratios
- ✅ Proper heading hierarchy
- ✅ ARIA labels where needed

---

## Deployment

### Live Site
The website is deployed via GitHub Pages and can be accessed at:
**[https://dani1157.github.io/Cleaning-Web/](https://dani1157.github.io/Cleaning-Web/)**

### Deployment Process
1. Repository created on GitHub
2. Local development using Git for version control
3. Regular commits with descriptive messages
4. Final push to main branch
5. GitHub Pages enabled in repository settings
6. Site automatically deployed from / (root)

### Local Development
To run this project locally:
```bash
git clone https://github.com/dani1157/Cleaning-Web.git
cd Cleaning-Web
# Open index.html in browser or use Live Server
```

---

## Credits & Acknowledgments

### Code & Resources
- **Font Awesome** - Icons ([fontawesome.com](https://fontawesome.com))
- **EmailJS** - Form handling ([emailjs.com](https://www.emailjs.com))
- **Google Fonts** - Typography ([fonts.google.com](https://fonts.google.com))

### Design Inspiration
- Modern cleaning service websites
- Family-oriented business branding
- Belfast local business aesthetics

### Special Thanks
- Thanks to all beta testers who provided feedback
- Family members who reviewed for authenticity
- Early customers who inspired the review system

### Image Credits
All SVG illustrations were custom-created for this project to represent:
- Cleaning professionals at work
- Friendly staff members
- Cleaning tools and equipment

---

## Future Improvements

### Planned Features
- [ ] Online booking calendar
- [ ] SMS confirmation for bookings
- [ ] Customer portal for recurring cleans
- [ ] Service packages with discounts
- [ ] Before/after photo gallery
- [ ] Referral rewards program
- [ ] Multi-language support
- [ ] Live chat integration

### Technical Improvements
- [ ] Convert to React for better state management
- [ ] Add PWA capabilities (offline mode)
- [ ] Implement service worker for caching
- [ ] Add more comprehensive unit tests
- [ ] Set up CI/CD pipeline
- [ ] Database integration for reviews
- [ ] Admin dashboard for managing inquiries

---

## Author
**Dani** - Web Developer

- GitHub: [@dani1157](https://github.com/dani1157)
- Project: [S&R Family and Friends](https://dani1157.github.io/Cleaning-Web/)

---

© 2026 S&R Family and Friends. All rights reserved. Clean with love.

