import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AppComponent } from './app.component';

export const routes: Routes = [
  // 1. RUTA INICIAL: Redirige cualquier intento de acceder a la raíz ('') a la ruta 'login'.
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  // 2. VISTA 1: Login
  { path: 'login', component: LoginComponent },
  
  // 3. VISTA 2: Contenido Principal. Usa MainContentComponent, NO AppComponent.
  { path: 'main/:username', component: AppComponent },
  
  // 4. Manejo de rutas no encontradas
  { path: '**', redirectTo: 'login' }
];

