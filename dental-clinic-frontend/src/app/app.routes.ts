// app.routes.ts
import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { WebsiteLayoutComponent } from './features/layout/website-layout/website-layout.component';
import { AdminLayoutComponent } from './features/layout/admin-layout/admin-layout/admin-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: WebsiteLayoutComponent,
    children: [
      { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
      { path: 'about', loadComponent: () => import('./features/about/about').then(m => m.About) },
      { path: 'services', loadComponent: () => import('./features/services/services').then(m => m.Services) },
      { path: 'contact', loadComponent: () => import('./features/contact/contact').then(m => m.Contact) },
      { path: 'appointment', loadComponent: () => import('./features/appointment/appointment-page').then(m => m.AppointmentPageComponent) }
    ]
  },

  {
    path: 'admin/login',
    loadComponent: () => import('./features/admin/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'services', loadComponent: () => import('./features/admin/service-management/service-management.component').then(m => m.ServiceManagementComponent) },
      { path: 'bookings', loadComponent: () => import('./features/admin/bookings-list/bookings-list.component').then(m => m.BookingsListComponent) },
      { path: 'calendar', loadComponent: () => import('./features/admin/calendar-view/calendar-view.component').then(m => m.CalendarViewComponent) },
      { path: 'availability', loadComponent: () => import('./features/admin/availability-settings/availability-settings.component').then(m => m.AvailabilitySettingsComponent) },

      // ✅ REMOVE the data property
      {
        path: 'bookings/:id',
        loadComponent: () => 
          import('./features/admin/booking-detail/booking-detail.component')
            .then(m => m.BookingDetailComponent)
      },
    ]
  }
];