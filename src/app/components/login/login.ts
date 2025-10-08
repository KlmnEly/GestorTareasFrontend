import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  credentials = {
    username: '',
    password: ''
  };

  constructor (
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit (): void {
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        console.log('Login exitoso');

        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error de login:', error);
        alert('Error al iniciar sesion, verifica tus credenciales.')
      }
    });
  }
}
