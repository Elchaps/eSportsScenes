# The Continental Cup - Design Guidelines

## Design Approach
**Futuristic Esports Aesthetic** - Inspired by modern gaming platforms (PlayStation Network, Epic Games, Riot Games) combined with African digital culture. Dark, cinematic, and electric with neon accents and holographic UI elements.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary:**
- Background: 240 8% 8% (deep navy-black)
- Surface: 240 10% 12% (slightly lighter cards)
- Neon Blue: 200 95% 55% (electric cyan)
- Gold Accent: 45 95% 60% (vibrant gold)
- Gradient Primary: Blue to Gold (200 95% 55% → 45 95% 60%)
- Text Primary: 0 0% 98%
- Text Secondary: 240 5% 70%

### B. Typography
**Fonts:** Orbitron (headings), Rajdhani (body text)
- Hero Headline: Bold, 3xl-5xl, tracking-tight
- Section Titles: Bold, 2xl-4xl, uppercase
- Body: Medium, base-lg, tracking-wide
- CTAs: Bold, uppercase, lg

### C. Layout System
**Spacing:** Tailwind units 4, 8, 12, 16, 20, 24, 32
**Containers:** max-w-7xl for content, full-width for backgrounds
**Vertical Rhythm:** py-16 to py-32 for sections

### D. Component Library

**Glowing Cards:**
- Border: 2px neon blue/gold gradient
- Background: Semi-transparent surface with backdrop blur
- Hover: Intensified glow effect
- Padding: p-6 to p-8

**Buttons:**
- Primary CTA: Solid gradient (blue→gold), bold text, px-8 py-4
- Secondary: Outline with glow, backdrop-blur if on images
- Hover: Pulsing glow animation

**Form Inputs:**
- Dark background with neon blue border
- Focus state: Intensified glow
- Placeholder: Muted text

## Page Sections (in order)

### 1. Hero Section
**Layout:** Full viewport (min-h-screen), centered content
**Background:** Animated Africa map with glowing connection lines between countries
**Content:**
- Headline: "🏆 The Continental Cup — Africa's Biggest Online FIFA Showdown"
- Tagline: "One Continent. One Champion."
- Subtext: "Powered by eSportsScenes — Africa's Home of Esports."
- CTA Button: "Join the Waiting List" (scroll to form)
- Floating partner logos (MTN, Red Bull, PlayStation, Twitch, YouTube Gaming) - faded, with caption below

### 2. About Section
**Layout:** 2-column on desktop (text + animated icons), single column mobile
**Elements:**
- Title with glowing underline
- Two paragraphs describing tournament
- 3 animated icon cards (Trophy, Africa Map, Game Controller)

### 3. Mission & Vision
**Layout:** 2-column card grid
**Design:** Futuristic cards with glowing borders, holographic backdrop
- Mission card (left)
- Vision card (right)

### 4. Core Values
**Layout:** Grid of 5 icon cards (2-3 columns responsive)
**Cards:** Fair Play, Unity, Excellence, Innovation, Empowerment
Each card: Icon, title, short description, glowing borders

### 5. Partners Section
**Layout:** Centered content with logo grid
**Elements:**
- Title + Subheading
- 3x3 grid of glowing placeholder logos (MTN, Red Bull, PlayStation, YouTube, Twitch, Nando's, Intel, KFC, Heineken)
- "Become a Partner" button
- Subtext below

### 6. Waiting List Form (CTA)
**Layout:** Centered, prominent section with gradient background
**Form Fields:**
1. PlayStation Username
2. Full Name
3. Email Address
4. Phone Number
**Button:** "Join the Waitlist" with animated glow
**Microcopy:** "Get notified first when registrations open."

### 7. Footer
**Layout:** Multi-column (logo/tagline, social links, contact)
**Elements:**
- eSportsScenes + Continental Cup logos
- Social icons (Instagram, TikTok, Twitch, YouTube, Twitter)
- Tagline: "🎮 Powered by eSportsScenes — One Continent. One Champion."
- Potential partners text
- Email: info@esportscenes.com

## Visual Effects
- **Parallax scrolling** on hero background
- **Light trail animations** on Africa map
- **Glow pulses** on CTAs and card borders
- **Hover states** intensify neon effects
- **Smooth scroll** to form section

## Images
**Hero Background:** Abstract/stylized Africa map with glowing nodes and connection lines (animated)
**Section Backdrops:** Subtle holographic patterns, digital African motifs

## Mobile Optimization
- Stack all multi-column layouts
- Reduce glow intensity for performance
- Maintain readability with larger touch targets
- Hero section adapts to mobile viewport