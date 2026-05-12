# Todo App

A beautiful, minimal todo application built with React Native and Expo. Capture, organize, and track your daily tasks with an intuitive interface and smooth animations.

## Features

- 📝 **Create & Manage Todos** — Add tasks with titles and descriptions
- 🌙 **Dark Mode** — Toggle between light and dark themes
- 🔍 **Search & Filter** — Find tasks quickly or filter by status
- ✅ **Track Progress** — Visual progress bar showing completion rate
- 📱 **Cross-Platform** — Works on iOS, Android, and web

## Quick Start

```bash
# Install dependencies
bun install

# Start development server
bun start

# Run on specific platform
bun ios      # iOS simulator
bun android  # Android emulator
bun web      # Web browser
```

## Project Structure

```
src/
├── app/              # Navigation & routing
├── pages/            # Onboarding, ViewTodo, CreateTodo screens
├── hooks/            # useTheme, useStorage, useCurrentPage
├── components/       # Reusable UI components
├── types/            # TypeScript types
└── theme.ts          # Light/dark theme definitions
```

## Tech Stack

- **React Native** — Mobile framework
- **Expo** — Development platform
- **TypeScript** — Type safety
- **Expo Router** — File-based routing
- **Lucide Icons** — Icon library
- **Reanimated** — Smooth animations

## License

MIT
