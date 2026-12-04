import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth-interceptor'; // <-- Asegúrate de importar este

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // Quitamos el mockApiInterceptor y dejamos solo el de seguridad:
    provideHttpClient(withInterceptors([authInterceptor])) 
  ]
};