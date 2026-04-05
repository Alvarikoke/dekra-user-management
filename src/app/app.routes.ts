import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login';
import { AuthGuard } from './core/guards/auth-guard';
import { NotFoundComponent } from './features/not-found/not-found';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'users',
    loadChildren: () => import('./features/users/users.routes').then(m => m.USERS_ROUTES),
    canActivate: [AuthGuard]
  },
  { path: '**', component: NotFoundComponent }
];