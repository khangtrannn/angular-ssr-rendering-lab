- Backend routing framework / Angular SSR Express Server

- Pre-render static route vs. dynamic route
  - Fallback to index.html

````ts
export const serverRoutes: ServerRoute[] = [
  {
    path: 'courses/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return [
        { id: '01' },
        { id: '02' },
      ]
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
```

- Custom Page Title & Meta Tags