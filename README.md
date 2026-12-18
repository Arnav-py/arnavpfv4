# Arnav — Software & Systems

A responsive personal portfolio built with vanilla JavaScript and CSS. The site is deployed as a static website on Vercel.

## Local development

No build step or framework runtime is required. Serve this directory with any static HTTP server that supports ES modules.

For example:

```bash
npx serve .
```

Then open the local URL printed by the server.

## Deploy to Vercel

1. Import `Arnav-py/arnavpfv4` in Vercel.
2. Select the **Other** framework preset.
3. Leave the build command empty.
4. Set the output directory to `.` (the repository root).
5. Deploy.

Future commits to `main` can trigger automatic deployments when Git integration is enabled.

## Content and configuration

- `config.js` — site identity, links, visual and animation configuration.
- `content.js` — profile, project, principles and journey content.
- `src/main.js` — page rendering and interaction behavior.
- `styles.css` and `runtime.css` — layout, visuals, 3D CSS objects and motion.
- `assets/favicon.svg` — site favicon.

The site respects the user's reduced-motion preference. External profile links are only rendered when configured in `config.js`.
