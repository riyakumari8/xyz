# Sustain Studio - Design Guidelines

## Design Approach

**Reference-Based Approach** drawing from:
- **Etsy** for artisan storytelling and product narratives
- **Shopify minimalist stores** (Kotn, Allbirds) for clean e-commerce patterns
- **Parachute Home** for cozy, lifestyle-focused product presentation
- **Muji** for calm, minimal aesthetic with purposeful whitespace

This sustainable e-commerce platform demands human-touched design that feels warm, intentional, and artisan-crafted.

## Color Palette

- **Sage Green**: #A8C3A0 (primary accent, CTAs, highlights)
- **Cream Beige**: #F7F4EA (backgrounds, cards, light sections)
- **Dusty Rose**: #DDB7A0 (secondary accent, tags, hover states)
- **Matte Charcoal**: #2E2E2E (text, headers, navigation)
- **Soft White**: #FFFFFF (alternating backgrounds)
- **Pastel Gradients**: Subtle sage-to-rose, cream-to-sage for section backgrounds

## Typography

**Font Families** (via Google Fonts):
- **Headings**: Playfair Display (400, 600, 700) - elegant, editorial feel
- **Body**: Poppins (300, 400, 500, 600) - modern, approachable readability
- **Accents**: Poppins (300 italic) for captions and quotes

**Hierarchy**:
- Hero Headlines: text-5xl to text-6xl, font-semibold, Playfair
- Section Headers: text-4xl, font-semibold, Playfair
- Product Titles: text-2xl, font-medium, Playfair
- Body Text: text-base, font-normal, Poppins
- Captions/Details: text-sm, font-light, Poppins
- Price Text: text-xl, font-medium, Poppins

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 24
- Tight spacing: gap-4, p-6 (compact elements, product cards)
- Standard spacing: gap-8, p-12 (section interiors)
- Generous spacing: py-20 to py-32 (section breathing room)

**Container Strategy**:
- Full-width sections with inner max-w-7xl mx-auto px-6
- Product grids: max-w-6xl
- Editorial content: max-w-4xl for storytelling

## Component Library

### Homepage Layout

**Hero Section** (h-[85vh]):
- Full-width lifestyle image showcasing sustainable living (artisan workspace, eco products in natural light)
- Centered content overlay with headline, tagline, primary CTA
- Soft vignette effect on image edges
- Blurred background (backdrop-blur-sm bg-white/30) for CTA buttons
- Floating badge: "Handpicked Sustainable Essentials"

**Category Showcase Section**:
- 4-column grid (grid-cols-2 lg:grid-cols-4) with large category cards
- Each card: full-bleed category image, overlaid gradient, category name, item count
- Categories: Eco Living, Art & Craft, Home Décor, Study & Productivity
- Hover: subtle image zoom (scale-105 transition)

**Featured Products Section**:
- 3-column product grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Product cards: image, title, artisan name, price, quick view button
- "New Arrivals" and "Staff Picks" subsections

**Brand Story Section**:
- 2-column split (image left, content right on desktop)
- Artisan workshop image or sustainable material close-up
- Headline, mission statement, "Our Story" link
- Soft cream background with subtle gradient

**Artisan Spotlight Section**:
- Horizontal scrolling carousel of maker profiles
- Cards: portrait image, artisan name, craft specialty, brief quote
- "Meet Our Makers" header

**Newsletter Signup Section**:
- Centered design with decorative organic shape background
- Headline "Join the Sustain Circle", email input, subscribe button
- Benefits list: early access, sustainability tips, maker stories

### Shop/Category Page

**Header Area**:
- Category title (Playfair, large), description, breadcrumbs
- Filter bar: Sort dropdown, filter toggle button
- View toggle: grid/list view

**Sidebar Filters** (desktop left column, mobile drawer):
- Price range slider
- Sustainability tags (zero-waste, eco-friendly, handmade)
- Material checkboxes (organic cotton, recycled, bamboo)
- Color swatches

**Product Grid** (main area):
- 3-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3), 4-column on xl
- Cards: Square product image, heart icon (wishlist), quick view on hover
- Product name, artisan credit, price
- Sustainability badges (small pills)

### Product Detail Page

**Product Gallery** (left column, 50% width on desktop):
- Large primary image with thumbnail carousel below
- Zoom on click, image gallery with 4-6 shots
- 360° view badge if available

**Product Information** (right column, 50% width):
- Product name (Playfair, text-4xl)
- Artisan credit with profile link
- Price with sustainability impact badge
- Short description paragraph
- Quantity selector, "Add to Cart" button (sage green, full width)
- Accordion sections: Story Behind, Materials & Care, Artisan Details, Shipping
- Related sustainability certifications icons

**Product Story Section** (full-width below):
- Editorial layout with images and text blocks
- Making process photos, material sourcing details
- Artisan profile with quote and portrait

**You May Also Like**:
- 4-product carousel with similar items

### Cart & Checkout

**Shopping Cart Page**:
- Cart items list with product thumbnail, details, quantity, remove
- Sticky sidebar with order summary, sustainability impact metric
- Recommended products carousel below

**Checkout Flow**:
- Multi-step (Shipping → Payment → Review)
- Progress indicator with organic connector line
- Form fields with soft rounded corners, gentle focus states
- Guest checkout option prominent

### About/Brand Story Page

**Hero Banner**:
- Full-width image of workshop or sustainable practices
- Overlaid mission statement

**Story Sections** (flowing layout):
- Alternating image-text blocks (left-right-left pattern)
- Sections: Our Beginning, Values, Impact, Community
- Pull quotes in Playfair italic, enlarged
- Infographic: sustainability metrics (trees saved, plastic reduced)

**Team Section**:
- 3-4 column grid of team members
- Circular portraits, names, roles

## Core UI Elements

**Navigation**:
- Clean top nav: Logo left, centered links (Shop, About, Stories, Contact), cart/account right
- Transparent on hero, solid cream on scroll
- Mobile: Hamburger → slide-in drawer

**Cards**:
- Soft rounded corners (rounded-2xl)
- Subtle shadows (shadow-sm default, shadow-md on hover)
- Cream or white backgrounds

**Buttons**:
- Primary: Sage green background, white text, rounded-full, px-8 py-3
- Secondary: Outlined dusty rose, hover fills with color
- On images: Blurred background (backdrop-blur-md bg-white/40)
- Soft transitions (transition-all duration-300)

**Forms**:
- Rounded inputs (rounded-lg), border sage green on focus
- Labels above fields (Poppins, text-sm)
- Generous padding (h-12)
- Inline validation with gentle messaging

**Badges/Tags**:
- Pill-shaped (rounded-full), small (px-3 py-1)
- Pastel fills: sage for eco, dusty rose for handmade
- Uppercase text (text-xs tracking-wide)

**Icons**:
- Heroicons (outline style for minimal aesthetic)
- Sparingly used, natural/organic themed where possible

## Images

**Hero Section**: Large lifestyle image showing sustainable living space - cozy reading nook with eco products, natural light, plants, artisan items displayed organically

**Category Cards**: Close-up product shots in natural settings - eco living items on wooden surfaces, art supplies in workspace, home décor in styled rooms, study items on minimalist desk

**Product Detail**: Multiple angles of products in lifestyle context, artisan hands crafting, material close-ups showing texture and quality

**Brand Story**: Workshop photos, artisan portraits, sustainable material sourcing, behind-the-scenes making process

**About Page**: Team in studio environment, community workshops, sustainable practices in action

## Special Features

**Sustainability Impact Tracker**: Visual metric on cart showing environmental impact (e.g., "This order saves 2.5kg of plastic")

**Artisan Profiles**: Mini-cards linking to maker stories, integrated throughout product browsing

**Organic Shapes**: Subtle SVG blob shapes as decorative background elements in section headers

**Soft Shadows & Depth**: Layered shadow system (shadow-sm for cards, shadow-lg for modals) creating gentle depth without harshness

**Pastel Gradients**: Background gradients transitioning sage-to-cream or cream-to-rose for section variety