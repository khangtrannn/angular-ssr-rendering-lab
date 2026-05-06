import { RenderMode, ServerRoute } from '@angular/ssr';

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
