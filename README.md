# NexusAuth - Modern Authentication Portal

A sleek, modern authentication portal built with React 19, Tailwind CSS 4, and glassmorphic design principles. NexusAuth provides a secure, visually stunning login experience with a focus on user experience and accessibility.

![NexusAuth Preview](/client/public/images/auth-hero-bg.jpg)

## Features

**Modern Design System**: Built on glassmorphic principles with layered transparency, soft shadows, and gradient accents. The interface uses a sophisticated color palette of indigo and purple with cyan highlights, creating a premium, trustworthy aesthetic.

**Responsive Layout**: Fully responsive design that works seamlessly across desktop, tablet, and mobile devices. The authentication form adapts intelligently to different screen sizes while maintaining visual integrity.

**Interactive Components**: Smooth animations and transitions provide visual feedback for all user interactions. Password visibility toggle, focus states with glow effects, and loading states create a polished user experience.

**Accessibility First**: Semantic HTML structure, proper ARIA labels, keyboard navigation support, and high contrast ratios ensure the portal is accessible to all users, including those with disabilities.

**Social Authentication**: Pre-built integration points for Google, GitHub, and Apple authentication methods, making it easy to extend with OAuth providers.

**Form Validation**: Built-in form validation with clear error messaging and visual feedback to guide users through the authentication process.

## Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Frontend Framework | React | 19.2.1 |
| Styling | Tailwind CSS | 4.1.14 |
| UI Components | shadcn/ui | Latest |
| Icons | Lucide React | 0.453.0 |
| Routing | Wouter | 3.3.5 |
| Build Tool | Vite | 7.1.7 |
| Language | TypeScript | 5.6.3 |

## Getting Started

### Prerequisites

Ensure you have Node.js 18+ and pnpm installed on your system.

```bash
node --version  # Should be 18.0.0 or higher
pnpm --version  # Should be 10.4.1 or higher
```

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/yourusername/nexus-auth-portal.git
cd nexus-auth-portal
pnpm install
```

### Development

Start the development server with hot module replacement:

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`. The development server watches for file changes and automatically reloads the browser.

### Building for Production

Create an optimized production build:

```bash
pnpm build
```

The compiled assets will be output to the `dist/` directory, ready for deployment.

### Preview Production Build

Test the production build locally before deployment:

```bash
pnpm preview
```

## Project Structure

```
nexus-auth-portal/
├── client/
│   ├── public/
│   │   └── images/              # Static assets and generated images
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   └── ui/              # shadcn/ui components
│   │   ├── contexts/            # React contexts (theme, auth)
│   │   ├── hooks/               # Custom React hooks
│   │   ├── lib/                 # Utility functions and helpers
│   │   ├── pages/               # Page-level components
│   │   │   └── AuthPortal.tsx   # Main authentication page
│   │   ├── App.tsx              # Root component with routing
│   │   ├── main.tsx             # React entry point
│   │   └── index.css            # Global styles and design tokens
│   └── index.html               # HTML template
├── server/                       # Placeholder for future backend
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── vite.config.ts               # Vite build configuration
```

## Design System

### Color Palette

The NexusAuth design system uses a carefully selected color palette to create visual hierarchy and guide user attention:

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Indigo | #6366f1 | Main brand color, buttons |
| Primary Purple | #a855f7 | Gradient accents, secondary actions |
| Accent Cyan | #06b6d4 | Interactive elements, focus states |
| Background Dark | #0f172a | Page background |
| Card Surface | #1e293b | Form containers, cards |
| Text Primary | #f1f5f9 | Main text content |
| Text Secondary | #cbd5e1 | Secondary text, placeholders |

### Typography

The design uses the Poppins font family exclusively, selected for its modern appearance and excellent readability:

- **Display (Headings)**: Poppins 600-700, used for titles and main headings
- **Body Text**: Poppins 400-500, used for form labels and descriptions
- **Small Text**: Poppins 400, used for helper text and captions

### Components

**Glass Card**: The signature glassmorphic container with backdrop blur, semi-transparent background, and soft border. Used for the main form container and social login buttons.

**Input Fields**: Enhanced input components with icon support, focus glow effects, and smooth transitions. Icons indicate the type of input (email, password).

**Buttons**: Gradient buttons with hover effects and loading states. The primary action button uses the indigo-to-purple gradient.

**Icons**: Lucide React icons provide consistent, scalable iconography throughout the interface.

## Customization

### Changing Colors

Edit the CSS variables in `client/src/index.css` to customize the color scheme:

```css
:root {
  --primary: #6366f1;           /* Change primary brand color */
  --accent: #06b6d4;            /* Change accent color */
  --background: #0f172a;        /* Change background */
}
```

### Modifying Fonts

Update the Google Fonts import in `client/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

Then update the font-family in `client/src/index.css`.

### Adding New Pages

Create new page components in `client/src/pages/` and add routes to `client/src/App.tsx`:

```tsx
import NewPage from "./pages/NewPage";

function Router() {
  return (
    <Switch>
      <Route path="/new-page" component={NewPage} />
    </Switch>
  );
}
```

## Performance Optimization

The project includes several optimizations for production:

- **Code Splitting**: Automatic route-based code splitting with Vite
- **Asset Optimization**: Images are optimized and cached with content hashing
- **CSS Purging**: Tailwind CSS automatically removes unused styles
- **Minification**: Production builds are minified and compressed

## Browser Support

NexusAuth supports all modern browsers:

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments

- Built with [React](https://react.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide React](https://lucide.dev)

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the development team.

---

**Created with attention to detail and a focus on user experience.**
