import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http'; // Importante para el consumo de APIs

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    // Define la estrategia de reutilización de rutas específica de Ionic
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    
    // Configura las funcionalidades de Ionic para componentes Standalone
    provideIonicAngular(),
    
    // Configura el sistema de rutas con precarga de módulos para mayor velocidad
    provideRouter(routes, withPreloading(PreloadAllModules)),
    
    // Habilita el cliente HTTP globalmente para poder consumir APIs en toda la app
    provideHttpClient(),
  ],
}).catch((err) => console.log(err));