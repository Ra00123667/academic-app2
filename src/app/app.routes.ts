import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    // Ruta inicial: redirecciona automáticamente al login al abrir la app
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    // Página de acceso validada (Requerimiento 1)
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    // Página extra 1: Listado de Personajes (Consumo de API)
    path: 'characters',
    loadComponent: () => import('./pages/characters/characters.page').then(m => m.CharactersPage)
  },
  {
    // Página extra 2: Listado de Ubicaciones (Consumo de API)
    path: 'locations',
    loadComponent: () => import('./pages/locations/locations.page').then(m => m.LocationsPage)
  },
  {
    // Página extra 3: Listado de Episodios (Consumo de API)
    path: 'episodes',
    loadComponent: () => import('./pages/episodes/episodes.page').then(m => m.EpisodesPage)
  }
];
