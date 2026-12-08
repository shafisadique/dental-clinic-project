import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // ✅ ADD THIS FIRST - The dynamic route that should NOT be prerendered
  {
    path: 'admin/bookings/:id',
    renderMode: RenderMode.Server   // This prevents prerendering
  },
  // ✅ Keep this as fallback for all other routes
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];