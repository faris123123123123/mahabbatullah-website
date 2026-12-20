SOFTWARE DESIGN DOCUMENT (SDD)

Mahabbatullah Wamardhotillah

Document Version: 1.0
Project: Mahabbatullah Wamardhotillah Website
Document Type: Software Design Document
Status: Initial Draft

⸻

1. System Overview

1.1 Purpose

This document defines the technical architecture, development standards, UI/UX system, project structure, and implementation guidelines for the Mahabbatullah Wamardhotillah website.

The website will be developed as a responsive, modern, lightweight, and maintainable informational platform.

1.2 Architecture Approach

Use a frontend-focused architecture.

The MVP does not require:

* Backend server.
* Database.
* Authentication.
* User accounts.
* Payment processing.
* Medical data storage.

Website content will be stored locally in structured TypeScript or JSON files.

⸻

2. Technology Stack

2.1 Core Technologies

Technology	Purpose
React	UI development
Vite	Development server and build tool
TypeScript	Type safety
Tailwind CSS	Styling
Lucide React	Icons
Framer Motion	Optional animations
Vercel	Deployment

2.2 Development Principles

* Component-based architecture.
* Reusable components.
* Clean and readable code.
* Mobile-first responsive design.
* Consistent design tokens.
* Minimal dependencies.
* Accessibility-first implementation.

2.3 Technology Restrictions

Do not introduce:

* Unnecessary backend infrastructure.
* Database services.
* Authentication providers.
* Large UI component frameworks.
* Unnecessary animation libraries.

Any additional dependency must provide a clear benefit.

⸻

3. Project Structure

Recommended project structure:

mahabbatullah-website/
│
├── docs/
│   ├── PRD.md
│   └── SDD.md
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── favicon.ico
│   └── robots.txt
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Philosophy.tsx
│   │   │   ├── Approach.tsx
│   │   │   ├── Leadership.tsx
│   │   │   ├── Activities.tsx
│   │   │   ├── Insights.tsx
│   │   │   ├── SocialMedia.tsx
│   │   │   └── Contact.tsx
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── Container.tsx
│   │       └── Card.tsx
│   │
│   ├── data/
│   │   ├── navigation.ts
│   │   ├── leadership.ts
│   │   ├── activities.ts
│   │   └── socialMedia.ts
│   │
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── .gitignore

The project structure may be adjusted when necessary, but maintain separation between components, content data, and styling.

⸻

4. UI/UX Design Direction

4.1 Design Concept

Premium Editorial Wellness + Subtle Islamic Values

The design should combine:

* Premium editorial aesthetics.
* Modern wellness visual language.
* Minimalist layouts.
* Subtle Islamic-inspired details.
* Human-centered imagery.
* Generous whitespace.

Avoid:

* Excessive decorative patterns.
* Overly complicated layouts.
* Aggressive gradients.
* Excessive animations.
* Generic AI-generated website aesthetics.
* Overuse of medical imagery.

4.2 Brand Colors

Use the following color palette:

Color	Hex	Usage
Deep Forest	#1E4035	Primary brand color
Sage Green	#A9B9A5	Secondary elements
Warm Ivory	#F7F5EF	Main background
Muted Gold	#C3A574	Accent
Soft Charcoal	#303530	Main text
White	#FFFFFF	Cards and contrast

4.3 Color Usage

Recommended application:

* Main background: Warm Ivory.
* Primary buttons: Deep Forest.
* Secondary backgrounds: Sage Green.
* Decorative details: Muted Gold.
* Body text: Soft Charcoal.
* Card backgrounds: White.

Do not use every color equally. Deep Forest and Warm Ivory should establish the primary visual identity.

⸻

5. Typography

5.1 Font Families

Use:

* Playfair Display for headings.
* DM Sans for body text and UI.

5.2 Typography Scale

Element	Desktop	Mobile
Hero heading	56–68px	36–42px
Section heading	36–44px	28–32px
Subheading	22–28px	20–24px
Body	16–18px	15–16px
Caption	13–14px	12–13px

Typography must remain readable and balanced across devices.

⸻

6. Layout System

6.1 Container

Maximum content width:

1200px

Use a centered container with consistent horizontal padding.

6.2 Section Spacing

Layout	Vertical Spacing
Desktop	96–128px
Tablet	80–96px
Mobile	64–80px

6.3 Grid

Use responsive CSS Grid and Flexbox.

Recommended:

* Desktop: 2–3 columns where appropriate.
* Tablet: 2 columns.
* Mobile: 1 column.

Avoid fixed widths that cause horizontal scrolling.

⸻

7. Responsive Design

The website must support:

* Mobile: 320px and above.
* Tablet: 768px and above.
* Desktop: 1024px and above.
* Large desktop: 1440px and above.

Requirements:

1. Navigation becomes a mobile menu.
2. Content grids collapse appropriately.
3. Images preserve aspect ratios.
4. Typography scales responsively.
5. Buttons remain touch-friendly.
6. No horizontal overflow.
7. Text remains readable without zooming.

⸻

8. Component Architecture

8.1 Navbar

Responsibilities:

* Display brand identity.
* Provide section navigation.
* Support mobile navigation.
* Provide a clear contact CTA.

8.2 Hero

Responsibilities:

* Communicate the platform’s main message.
* Display supporting description.
* Provide primary and secondary CTAs.
* Display a relevant image.

8.3 About

Responsibilities:

* Explain the platform.
* Present its vision and mission.
* Introduce its background.

8.4 Philosophy

Responsibilities:

* Explain the holistic development philosophy.
* Display the four development dimensions.

8.5 Approach

Present four dimensions:

1. Mental.
2. Physical.
3. Spiritual.
4. Social.

Use a clean card-based layout with meaningful icons.

8.6 Leadership

Responsibilities:

* Display leadership profiles.
* Present approved biographies.
* Display authorized photographs.
* Provide relevant references.

8.7 Activities

Responsibilities:

* Display documented activities.
* Show dates and descriptions when verified.
* Support image galleries where appropriate.

8.8 Insights

Responsibilities:

* Display educational content cards.
* Link to relevant publications.
* Use static content for the MVP.

8.9 Social Media

Display official links to:

* TikTok.
* Instagram.
* YouTube.
* Facebook.

8.10 Contact

Responsibilities:

* Present approved contact channels.
* Provide accessible links.
* Avoid publishing private information.

⸻

9. Data Structure

Store static content separately from UI components.

Example:

leadership.ts

export interface Leader {
  id: string;
  name: string;
  title?: string;
  biography: string;
  image?: string;
  references?: string[];
}
export const leadership: Leader[] = [
  {
    id: "dato-aidit",
    name: "Dato' Aidit Bin Ghazali",
    biography: "Approved biography will be added after verification.",
    references: [
      "https://simplyislam.sg/our-scholars/dato-aidit-bin-ghazali/"
    ]
  },
  {
    id: "hasan-abu-faris",
    name: "Hasan Abu Faris",
    biography: "Approved biography will be added after verification.",
    references: []
  }
];

socialMedia.ts

export const socialMedia = [
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@mahabbatullah.id"
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/mahabbatullahwamardhotillah/"
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@mahabbatullahwamardhotillah"
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61597369586679"
  }
];

Do not invent missing content. Use clearly identified placeholders until information is approved.

⸻

10. Image and Asset Management

10.1 Image Guidelines

Recommended aspect ratios:

Image Type	Aspect Ratio
Hero	16:9 or 3:2
Leadership portrait	4:5
Activity cards	4:3
General content	16:9

10.2 Image Optimization

* Prefer WebP or AVIF.
* Use descriptive filenames.
* Include alt text.
* Compress images.
* Use lazy loading below the fold.
* Avoid oversized original photographs.

10.3 Asset Permissions

Only use:

* Officially supplied photographs.
* Properly licensed images.
* Images approved for publication.

Do not fabricate leadership photographs or imply that stock photography depicts actual platform activities.

⸻

11. Navigation and Interaction

11.1 Navigation Items

Recommended:

* Home
* About
* Philosophy
* Approach
* Leadership
* Activities
* Insights
* Contact

11.2 Interaction Requirements

* Smooth scrolling.
* Accessible mobile menu.
* Button hover states.
* Card hover states.
* Subtle entrance animations.
* Clear focus states.

Animations should improve the experience without affecting performance or accessibility.

⸻

12. Animation Guidelines

Use Framer Motion only when necessary.

Recommended:

* Subtle fade-in.
* Gentle upward reveal.
* Small hover transitions.
* Simple navigation transitions.

Avoid:

* Excessive parallax.
* Large continuous animations.
* Distracting motion.
* Animations that delay access to content.

Respect the user’s reduced-motion preference.

⸻

13. SEO Implementation

Configure:

* Page title.
* Meta description.
* Open Graph title.
* Open Graph description.
* Open Graph image.
* Favicon.
* Semantic HTML.
* Heading hierarchy.
* Sitemap.
* Robots.txt.

Suggested page title:

Mahabbatullah Wamardhotillah | Holistic Human Development

Suggested meta description:

Discover Mahabbatullah Wamardhotillah, a platform promoting balanced human development through mental, physical, spiritual, and social well-being.

Do not add unsupported claims to metadata.

⸻

14. Performance Requirements

Target good Core Web Vitals.

Implementation guidelines:

* Optimize images.
* Minimize JavaScript bundles.
* Avoid unnecessary dependencies.
* Use code splitting when useful.
* Prevent layout shifts.
* Lazy-load non-critical assets.
* Avoid unnecessary third-party scripts.

⸻

15. Security and Privacy

Requirements:

1. Do not store personal health information.
2. Do not collect sensitive user data.
3. Do not publish private contact information without permission.
4. Use HTTPS in production.
5. Use safe external link attributes.
6. Keep dependencies updated.
7. Avoid embedding secret API keys in frontend code.

The MVP should not require user accounts or a database.

⸻

16. Testing

16.1 Functional Testing

Verify:

* Navigation links.
* CTA buttons.
* Social media links.
* Contact links.
* Mobile menu.
* Smooth scrolling.

16.2 Responsive Testing

Test:

* Small mobile.
* Standard mobile.
* Tablet.
* Laptop.
* Desktop.

16.3 Visual Testing

Check:

* Typography.
* Spacing.
* Colors.
* Image proportions.
* Card alignment.
* Responsive layouts.

16.4 Accessibility Testing

Check:

* Keyboard navigation.
* Focus indicators.
* Image alt text.
* Color contrast.
* Semantic structure.

⸻

17. Deployment

Recommended platform: Vercel.

Deployment process:

1. Create the React + Vite project.
2. Configure TypeScript.
3. Install Tailwind CSS.
4. Implement reusable components.
5. Add static content.
6. Test the website locally.
7. Push the project to GitHub.
8. Connect the repository to Vercel.
9. Configure build settings.
10. Deploy and verify the production website.

Recommended build command:

npm run build

Recommended output directory:

dist

⸻

18. AI Development Instructions

The AI coding agent must follow these instructions.

18.1 General Rules

1. Read PRD.md before implementation.
2. Read SDD.md before writing code.
3. Follow the approved brand identity.
4. Use the specified technology stack.
5. Build reusable components.
6. Keep code clean and maintainable.
7. Prioritize responsive design.
8. Do not invent organizational information.
9. Do not fabricate testimonials or achievements.
10. Do not introduce unnecessary features.

18.2 Design Rules

* Use Deep Forest as the primary brand color.
* Use Warm Ivory as the main background.
* Use Playfair Display for headings.
* Use DM Sans for body text.
* Maintain generous whitespace.
* Use subtle Islamic-inspired visual details.
* Keep the interface premium, modern, and human-centered.

18.3 Development Rules

* Use TypeScript.
* Use semantic HTML.
* Use reusable React components.
* Keep content in separate data files.
* Use responsive Tailwind classes.
* Optimize images.
* Ensure accessible interactions.

18.4 Content Rules

If information is missing:

* Use a placeholder.
* Mark the content as requiring verification.
* Do not create fictional facts.
* Do not assume professional qualifications.
* Do not publish private information.

18.5 Final Objective

Build a professional, elegant, responsive, and trustworthy website that accurately represents Mahabbatullah Wamardhotillah.

The final website should feel like a premium holistic human development platform rather than a generic template.

⸻

End of SDD