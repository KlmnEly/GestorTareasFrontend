import { Routes } from '@angular/router';
import { Tasks } from './components/tasks/tasks';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Pagina404 } from './components/pagina404/pagina404';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
        path: "login",
        component: Login
    },
    {
        path: "dashboard",
        component: Dashboard,
        canActivate: [AuthGuard]
    },
    {
        path: "tasks",
        component: Tasks,
        canActivate: [AuthGuard]
    },
    {
        path: '',
        redirectTo: '/dashboard',
        pathMatch: 'full'
    },
    {
        path: "**",
        component: Pagina404,
        canActivate: [AuthGuard]
    },
];
