
import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { NuevaRenta } from './pages/nueva-renta/nueva-renta';

export const routes: Routes = [
  {
    // Pantalla de inicio de sesión.
    path: 'login',
    component: Login
  },
  {
    // Pantalla principal compartida por los tres roles.
    path: 'home',
    component: Home
  },
  {
    // Al entrar a la raíz, redirigimos al login.
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    // Pantalla de nueva-renta
    path: 'nueva-renta', 
    component: NuevaRenta  
  }
];
