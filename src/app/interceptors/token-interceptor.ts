// token.interceptor.ts (Cambiado a función)
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth'; 

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService); 
  const authToken = authService.getToken();

  if (authToken) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authToken}` 
      }
    });

    return next(clonedRequest);
  }
  
  return next(req);
};