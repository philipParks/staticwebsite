# PORTFOLIO WEBSITE BUILD STEPS

## Introduction

This website is built to showcase the professional work of Philip Parks. It has been built in React using Vite. It was created as an application that would best work with AWS Amplify.

##  1. Install React Router

I ran the following command in my local project folder

`npm install react-router`

This is done to set up client-side routing. This keeps the Vite build simple while giving visitors instant, zero-reload transitions between pages.

## 2. Create page components

Create a `src/pages/` folder to keep the views organized, and add a component for each page.

## 3. Configure the router and shared layout

Wrap the root application in `<BrowserRouter>` inside `src/main.jsx`

## 4. Navigation

Define a navigation bar (using `<Link>`instead of `<a>` tags so pages switch without refreshing) and map the URL paths inside `src/App.jsx`

## 5. Configure AWS Amplify for multi-page URLs

When deploying the client-side routed Vite app to AWS Amplify, navigating directly to `https://booyesum.com` or refreshing the page will trigger a **404 Not Found** error unless Amplify is told to hand off unknown paths to React. The following regex rule ensures that static files such as JS, CSS, images, etc. load normally while any page route is routed to index.html for React Router to render.

1. **Verify build output:** Ensure the Amplify build settings (`amplify.yml`) point to Vite's `dist` output directory.
2. **Add a 200 Rewrite rule:** In the AWS Amplify Console, open the app, go to **Hosting > Rewrites and redirects**, and add this rule:

- **Source address:** `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>>`
- **Target address:** `/index.html`
- **Type:** `200 (Rewrite)`

## **How to Start a browser in your vs code**

To view your Vite React app locally, **start the development server by running** `npm run dev` in your project's root folder and open [http://localhost:5173](http://localhost:5173) in your browser. [1] [Vite Guide](https://vite.dev/guide/), [2] [YouTube Short - Starting a Local Server](https://www.youtube.com/shorts/mL2aad5JRQo)

### Start the development server

1. **Open your terminal:** Navigate to the root directory of your Vite project (where your `package.json` file is located). [1] (https://medium.com/@ayiaware/how-to-run-a-vite-react-project-on-your-computer-a-step-by-step-guide-403c0a4db961)
2. **Install dependencies (if you haven't yet):** Run `npm install` to download the required packages. [1] (https://medium.com/@ayiaware/how-to-run-a-vite-react-project-on-your-computer-a-step-by-step-guide-403c0a4db961)
3. **Run the `dev` command:** Type `npm run dev` and press *Enter*. [1] (https://medium.com/@ayiaware/how-to-run-a-vite-react-project-on-your-computer-a-step-by-step-guide-403c0a4db961), [2] (https://www.youtube.com/shorts/mL2aad5JRQo)
4. **Open the local URL:** Hold *Ctrl* (or *Cmd* on Mac) and click the http://localhost:5173 link printed in your terminal, or paste it into your browser. Any changes you save to your code will update automatically on the page. [1] (https://vite.dev/guide/), [2] (https://www.youtube.com/shorts/mL2aad5JRQo)

### Helpful options

• **Open the browser automatically:** Run `npm run dev -- --open` so Vite launches your default browser right away. [1] (https://github.com/vitejs/vite/discussions/8467), [2] (https://vite.dev/guide/)
• **View on your phone or tablet:** Run `npm run dev -- --host` to generate a Network URL. Open that address on any device connected to the same Wi-Fi network. [1] (https://www.facebook.com/thecodextron/videos/preview-your-react-vite-app-on-your-phone-instantly-no-deployment-needed-just-ma/1642262104132811/)
• **Preview your production build:** To test the compiled files locally before deploying, run `npm run build` followed by `npm run preview`. [1] (https://vite.dev/guide/)
Check out the official *Vite Getting Started Guide* for more CLI commands and configuration details. [1] (https://vite.dev/guide/)

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
