# Contributing to NexusAuth

Thank you for your interest in contributing to NexusAuth! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. Please be respectful and constructive in all interactions.

## Getting Started

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/yourusername/nexus-auth-portal.git
   cd nexus-auth-portal
   ```
3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/original/nexus-auth-portal.git
   ```

### Setup Development Environment

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the development server:
   ```bash
   pnpm dev
   ```

3. Verify everything works by running tests:
   ```bash
   pnpm check
   ```

## Making Changes

### Create a Feature Branch

Always create a new branch for your work:

```bash
git checkout -b feature/your-feature-name
```

Use descriptive branch names that reflect the feature or fix you're working on.

### Code Style

- Follow the existing code style and patterns
- Use TypeScript for type safety
- Write meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Commit Messages

Write clear, descriptive commit messages:

```bash
git commit -m "Add feature: describe what was added"
git commit -m "Fix: describe what was fixed"
git commit -m "Refactor: describe what was refactored"
```

## Testing Your Changes

Before submitting a pull request:

1. Run the TypeScript checker:
   ```bash
   pnpm check
   ```

2. Build the project:
   ```bash
   pnpm build
   ```

3. Test the production build:
   ```bash
   pnpm preview
   ```

4. Verify your changes work as expected in the browser

## Submitting a Pull Request

1. Push your branch to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. Go to the original repository and click "New Pull Request"

3. Select your fork and branch

4. Fill in the pull request template with:
   - Clear description of changes
   - Reason for the changes
   - Screenshots if applicable
   - Any related issues

5. Wait for review and address any feedback

## Design Guidelines

When contributing UI changes:

- Maintain the glassmorphic design aesthetic
- Use the established color palette
- Ensure components are responsive
- Test accessibility with keyboard navigation
- Maintain consistent spacing and typography

## Component Guidelines

When creating new components:

- Place them in `client/src/components/`
- Use TypeScript with proper type definitions
- Make components reusable and composable
- Add JSDoc comments explaining props and usage
- Follow the existing naming conventions

## Performance Considerations

- Minimize bundle size impact
- Avoid unnecessary re-renders
- Use lazy loading for large components
- Optimize images and assets
- Profile changes with browser DevTools

## Documentation

- Update README.md if adding new features
- Add comments to complex code sections
- Update type definitions and interfaces
- Document any new environment variables

## Questions or Need Help?

- Check existing issues and discussions
- Open a new issue for bugs or feature requests
- Ask questions in pull request comments
- Reach out to the maintainers

Thank you for contributing to NexusAuth!
