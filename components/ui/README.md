# SHADCN UI COMPONENT ARCHITECTURE GUIDE

This repository is pre-configured with **Tailwind CSS**, **TypeScript**, and support for **shadcn/ui** component organization paths. 

---

## 1. Default Directory Mapping

In standard configurations, **shadcn** expects its component files to live inside a dedicated path. In this project:
- **Default Components Path**: `/components/ui` (placed at the project root)
- **Path Mapping Alias**: `@/components/ui`
- **Utility Helpers**: `/lib/utils.ts` (aliased to `@/lib/utils`)

### Why `/components/ui` is Important:
1. **CLI Compliance**: The shadcn CLI parses your `components.json` configuration. By defaulting components to `/components/ui`, any subsequent running of `npx shadcn add <component>` will instantly create and place files inside this directory.
2. **Path Cleanliness**: Keeping ui components (atomic elements like buttons, inputs, cards) separated from domain-specific features or layouts prevent folder bloat.
3. **TypeScript Aliases**: Matches standard imports so that team members can copy-paste from registries directly (e.g. `import { Button } from "@/components/ui/button"`) without modifying paths.

---

## 2. Setup Guide (From Scratch)

If you are porting this component setup to a fresh React project that does not yet have Tailwind or TypeScript, here is the setup guide:

### Step A: Setup TypeScript
If your project is plain JavaScript, convert it to TypeScript:
```bash
npm install -D typescript @types/react @types/react-dom
npx tsc --init
```
Update your `tsconfig.json` to support bundler path resolution and mapping:
```json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Step B: Setup Tailwind CSS (v4)
Install Tailwind CSS in your environment:
```bash
npm install tailwindcss @tailwindcss/postcss postcss
```
In your global css file (e.g., `src/index.css`), import Tailwind:
```css
@import "tailwindcss";
```

### Step C: Initialize shadcn CLI
Run the automated non-interactive installer to bootstrap the directories, themes, and configuration files instantly:
```bash
npx shadcn@latest init --defaults
```
This script creates a `components.json` at your project root, sets up your theme, and defines `/components/ui` as your default target.

### Step D: Add shadcn Components
Now, you can install any modular component directly:
```bash
npx shadcn add card button dialog popover
```
This automatically populates the `/components/ui` folder with premium, accessible atomic units.
