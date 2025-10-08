// header.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

    constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogout(): void {
    // 1. Ejecutar la lógica de limpieza del token
    this.authService.logout();
    
    // 2. Redirigir al usuario a la página de login
    this.router.navigate(['/login']); 
    
    // Opcionalmente, puedes añadir una notificación de "Sesión cerrada con éxito" aquí.
  }
}