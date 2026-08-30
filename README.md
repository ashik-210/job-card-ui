# Job Card UI

A responsive job/position card component built with React and Tailwind CSS. Displays a role title, tags, image, and description — great for job boards, portfolios, or listing pages.

## Features

- Fully responsive (stacks vertically on mobile, horizontal on larger screens)
- Customizable via props: image, position, and two tags
- Built with Tailwind CSS utility classes
- Lightweight, no external dependencies beyond React

## Tech Stack

- React
- Tailwind CSS

## Installation

```bash
git clone https://github.com/your-username/job-card-ui.git
cd job-card-ui
npm install
npm run dev
```

## Usage

```jsx
import Card from './components/Card'

<Card
  position="Junior Developer"
  tag1="App"
  tag2="Testing"
  image="https://your-image-url.com/image.jpg"
/>
```

## Props

| Prop     | Type   | Default              | Description                     |
|----------|--------|-----------------------|----------------------------------|
| `image`  | string | placeholder image URL | Image shown in the card          |
| `position` | string | "To be employed"   | Job/role title                   |
| `tag1`   | string | "Tag1"                | First tag label                  |
| `tag2`   | string | "Tag2"                | Second tag label                 |

## License

MIT








# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
