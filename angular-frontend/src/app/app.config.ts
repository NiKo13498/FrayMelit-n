import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling }       from '@angular/router';
import { provideHttpClient }                         from '@angular/common/http';
import { routes }                                    from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Pone disponible HttpClient en toda la app
    provideHttpClient(),

    // Forzar a las rutas de la navbar a iniciar desde el principio de la página
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      })
    )
  ]
};
