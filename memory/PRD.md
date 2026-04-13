# Pho Cuong Restaurant Website - Product Requirements Document

## Project Overview
**Project Name**: Pho Cuong Vietnamese Restaurant Website  
**Type**: Informational Landing Page  
**Created**: December 2025  
**Last Updated**: December 2025

---

## Problem Statement
Create a premium, modern, high-converting single-page website for Pho Cuong, a specialized Vietnamese restaurant in Wichita, KS. The website should position the restaurant as "Wichita's Definitive Pho Experience" and drive phone orders through compelling design and strategic CTAs.

---

## Target Audience
**Primary Persona**: "The Wichita Foodie"
- Values authenticity over fusion cuisine
- Willing to travel across town for quality food
- Appreciates traditional preparation methods
- Seeks consistent, high-quality meals
- Age: 25-55
- Tech-savvy, uses mobile for restaurant research

**Secondary Persona**: Local Families
- Looking for fast, friendly service
- Values cleanliness and professionalism
- Seeks diverse menu options
- Price-conscious but willing to pay for quality

---

## Core Requirements

### Design Guidelines
- **Color Palette**: "Modern Noir & Vermilion"
  - Primary: Deep Matte Black (#1A1A1A)
  - Secondary: Vibrant Pho-Red (#D32F2F) for CTAs
  - Accents: Warm Cream (#F9F7F2)
  - Supporting: Minimalist Slate
- **Typography**: 
  - Headings: Playfair Display (Serif, traditional-luxe feel)
  - Body: Montserrat (Sans-Serif, clean and modern)
- **Visual Style**: Minimalist, high-contrast with large food photography and generous whitespace
- **Tone**: Sophisticated yet welcoming, expert, authentic

### Website Structure
1. **Header/Navigation**
   - Fixed header with smooth scroll navigation
   - Links: About, Menu, Gallery, Contact
   - Prominent "Order Now" CTA button

2. **Hero Section**
   - Full-width steaming pho bowl background image
   - Headline: "Wichita's Definitive Pho Experience"
   - Sub-headline emphasizing authenticity and expertise
   - Dual CTAs: "View Our Menu" (scroll) + "Order To-Go" (phone)
   - Quick info: Location, Rating (4.3★, 445+ reviews)

3. **About/Experience Section**
   - Focus on four-year legacy of perfection
   - Three feature cards:
     - The Art of the Broth (fresh ingredients, traditional recipes)
     - Traditional Methods (decades of expertise, slow-simmer)
     - Regional Diversity (all Vietnamese regions represented)
   - High-quality imagery of fresh ingredients

4. **Menu Section**
   - Category tabs for easy navigation
   - Five categories:
     - Phở (Vietnamese Noodle Soup)
     - Bò Kho (Beef Stew Soup)
     - Cơm Chiên (Fried Rice)
     - Appetizers
     - Beverages
   - Each item shows: Name, Description, Price, Image (where available)
   - Featured badge for signature dishes
   - Price disclaimer note
   - CTA: "Call to Order Now"

5. **Why Pho Cuong**
   - Three-column layout with icons:
     - The Secret is the Broth (expert chefs, traditional methods)
     - Fast & Fresh (quick service, professional staff)
     - The Wichita Favorite (4.3 stars, 445+ reviews, travel-worthy)
   - Stats bar: Years in business, Rating, Customer count

6. **Testimonials**
   - Auto-rotating carousel (5-second intervals)
   - Manual navigation (prev/next arrows + dots)
   - Displays: 5-star rating, quote, name, date
   - Trust indicator below carousel

7. **Gallery**
   - 4-column grid (responsive)
   - 8 images: restaurant photos, food, menu items
   - Lightbox modal on click
   - Images include: Logo, exterior, dishes, menu boards

8. **Footer/Contact**
   - Three columns:
     - About (description, rating display)
     - Hours of Operation (formatted)
     - Visit Us (address, phone, features, Google Maps link)
   - Feature badges: Free Parking, Air Conditioned, To-Go Available
   - Large CTA section with red background
   - Copyright and attribution

---

## What's Been Implemented ✅

### Phase 1 - Frontend (December 2025)
- ✅ Created comprehensive mock data (`/app/frontend/src/data/mock.js`)
  - Restaurant information (name, contact, hours, rating)
  - Menu with 5 categories and 20+ items with accurate pricing
  - 4 customer testimonials
  - 8 gallery images
  - 3 feature highlights

- ✅ Built all React components:
  - `Header.jsx` - Fixed navigation with mobile menu
  - `HeroSection.jsx` - Full-width hero with CTAs
  - `AboutSection.jsx` - Three-card feature layout
  - `MenuSection.jsx` - Tabbed menu with category switching
  - `WhyPhoCuong.jsx` - Three-column proof points + stats
  - `TestimonialsSection.jsx` - Auto-rotating carousel
  - `GallerySection.jsx` - Grid layout with lightbox
  - `Footer.jsx` - Complete contact and CTA section

- ✅ Styling:
  - Custom CSS (`/app/frontend/src/styles/custom.css`)
  - Google Fonts integration (Playfair Display, Montserrat)
  - Responsive design (mobile-first)
  - Smooth scroll behavior
  - Custom animations (fade-in, slide-up)
  - Hover effects and transitions
  - Custom scrollbar styling

- ✅ Functionality:
  - Smooth scroll navigation
  - Mobile hamburger menu
  - Menu category switching
  - Auto-rotating testimonial carousel with manual controls
  - Gallery lightbox modal
  - Click-to-call functionality throughout
  - Responsive images

- ✅ Accessibility:
  - Focus states on interactive elements
  - ARIA labels for navigation buttons
  - Semantic HTML structure
  - Alt text for all images
  - Keyboard navigation support

---

## Technical Architecture

### Frontend
- **Framework**: React 19.0.0
- **Routing**: React Router DOM 7.5.1
- **Styling**: Tailwind CSS + Custom CSS
- **Components**: Shadcn UI
- **Icons**: Lucide React
- **Build Tool**: Create React App with CRACO

### Assets
- **Images**: Mix of client-provided photos and Unsplash stock
- **Fonts**: Google Fonts (Playfair Display, Montserrat)

### Deployment
- Preview URL: https://pho-cuong-wichita.preview.emergentagent.com
- Hot reload enabled for development

---

## Menu Data (Extracted from Images)

### Phở - Vietnamese Noodle Soup
- Phở Gà (Chicken) - $11.50
- Phở Tái (Rare Beef) - $11.50
- Phở Tái Nạm (Beef Combo) - $11.50
- Phở Bò Viên (Meatball) - $11.50
- Phở Đặc Biệt (House Special) - $12.50

### Bò Kho - Beef Stew
- With Rice Noodles - $12.50 (Featured)
- With French Bread - $12.50 (Featured)

### Cơm Chiên - Fried Rice
- Crab Meat & Shrimp - $13.25 (Featured)
- Salted Fish - $12.25
- Chicken - $11.50
- Pork - $11.50

### Appetizers
- Egg Rolls (2 pc) - $3.50
- Crab Rangoon (6 pc) - $6.50
- Spring Rolls (2 pc) - $4.50

### Beverages
- Vietnamese Iced Coffee (Cà Phê Sữa Đá) - $4.75
- Vietnamese Black Coffee (Cà Phê Đen Đá) - $4.50
- Fresh Iced Tea (Trà Đá) - $2.50
- Durian Smoothie - $5.50
- Jackfruit Smoothie - $5.50
- Soursop Smoothie - $5.50

---

## Key Testimonials

1. **Britt H.** (5★, 11 months ago)
   - "THE BEST for pho... We travel all the way across town just to go here."

2. **Darcy D.** (5★, 4 months ago)
   - "Wonderful customer service and the absolute best pho and crab rangoon that I've had."

---

## Restaurant Information

**Name**: Pho Cuong  
**Phone**: +1 316-260-8218  
**Address**: 6605 E 37th St N Ste 100, Wichita, KS 67220

**Hours**:
- Monday: Closed
- Tuesday - Saturday: 9:00 AM - 8:00 PM
- Sunday: 9:00 AM - 3:00 PM

**Rating**: 4.3 stars from 445+ reviews

**Features**:
- Free Parking Available
- Fully Air Conditioned
- To-Go Orders Welcome
- Clean, Professional Environment
- Fast Service Despite Busy Atmosphere

---

## Prioritized Backlog

### P1 - High Priority Enhancements
- [ ] Add Google Maps embed in footer for visual location reference
- [ ] Implement Google Analytics for visitor tracking
- [ ] Add Open Graph meta tags for social media sharing
- [ ] Create custom 404 page
- [ ] Add loading states for images

### P2 - Medium Priority
- [ ] Integrate with online ordering platforms (DoorDash, UberEats, GrubHub)
- [ ] Add email newsletter signup form
- [ ] Create special offers/promotions banner system
- [ ] Add more gallery images as they become available
- [ ] Implement lazy loading for images

### P3 - Nice to Have
- [ ] Backend for contact form submissions
- [ ] Admin panel for menu updates
- [ ] Multi-language support (English/Vietnamese)
- [ ] Blog section for restaurant news
- [ ] Customer loyalty program integration
- [ ] Online table reservation system

---

## Success Metrics (Proposed)

1. **Phone Call Conversions**: Track clicks on "Order Now" CTAs
2. **Time on Site**: Average > 2 minutes indicates engagement
3. **Bounce Rate**: Target < 40% for single-page site
4. **Mobile Traffic**: Expected > 60% mobile visitors
5. **CTA Click-Through Rate**: Target > 15% on primary CTAs
6. **Gallery Engagement**: Track lightbox opens
7. **Menu Section Time**: Track how long users spend reviewing menu

---

## Notes

- All menu prices extracted from provided restaurant images
- Used client-provided photos for gallery authenticity
- Supplemented with professional Unsplash images for hero and about sections
- Color scheme strictly follows "Modern Noir & Vermilion" brief
- No backend implementation needed for Phase 1 (informational only)
- All CTAs direct to phone number for order placement
- Designed for maximum conversion on mobile devices

---

## Next Steps

1. Gather feedback on Phase 1 implementation
2. Discuss potential P1 enhancements (Google Maps, Analytics)
3. Consider online ordering platform integration
4. Collect additional high-quality restaurant/food photos if available
5. Discuss ongoing maintenance and content update process
