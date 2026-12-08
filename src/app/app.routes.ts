
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { adminGuard } from './admin-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },

  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./admin/admin').then(m => m.Admin)
  }
];
