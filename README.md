# ChronoAge - Production-Ready Age Calculator

A modern, accessible age calculator built with React, TypeScript, and Framer Motion. Features precise age calculation with leap year support, beautiful animations, and comprehensive testing.

## 🌟 Features

- **Exact Age Calculation**: Calculates age in years, months, and days
- **Leap Year Support**: Handles leap years and all edge cases correctly
- **Input Validation**: Real-time validation with helpful error messages  
- **Smooth Animations**: Framer Motion animations with spring physics
- **Fully Accessible**: ARIA labels, keyboard navigation support
- **Mobile-First Design**: Responsive layout with glassmorphism styling
- **Unit Tested**: 15 comprehensive tests using Vitest
- **Type-Safe**: Built with TypeScript for reliability

## 🚀 Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: TailwindCSS 4 (utility-first)
- **Animations**: Framer Motion 12
- **Testing**: Vitest + React Testing Library
- **Code Quality**: ESLint + Prettier

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd chronoAge

# Install dependencies
npm install

# Run development server
npm run dev
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with UI
npm test:ui

# Run tests in watch mode
npm run test -- --watch
```

## 🏗️ Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
chronoAge/
├── src/
│   ├── components/
│   │   ├── InputGroup.tsx      # Reusable input with validation
│   │   └── ResultDisplay.tsx   # Animated age display
│   ├── hooks/
│   │   └── useAgeCalculator.ts # State management hook
│   ├── utils/
│   │   ├── dateUtils.ts        # Core calculation logic
│   │   └── dateUtils.test.ts   # Unit tests
│   ├── App.tsx                 # Main application
│   └── index.css               # Global styles + Tailwind
├── vitest.config.ts            # Test configuration
└── package.json
```

## 🎨 Key Implementation Details

### Date Calculation
- Uses local time for calculations to avoid timezone issues
- Handles month/day overflow correctly
- Validates dates including leap year edge cases (Feb 29)

### Performance Optimizations
- Memoized calculations with `useMemo`
- Memoized callbacks with `useCallback`
- Component-level memoization with `React.memo`

### Accessibility
- Semantic HTML with proper ARIA labels
- Keyboard navigation support
- Screen reader friendly error messages
- Focus management

## 🌐 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify
```

Or use the Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🧑‍💻 Development

```bash
# Format code
npm run format

# Lint code
npm run lint
```

## 📝 License

MIT

## 🙏 Acknowledgments

Built as a showcase of modern React best practices including hooks, TypeScript, testing, and animations.
