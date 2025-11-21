import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.error = '';
    this.authService.login(this.email, this.password).subscribe({
      next: res => {
        this.authService.saveSession(res);
        if (res.rol === 'ADMIN') {
          this.router.navigate(['/admin/solicitudes']);
        } else {
          this.router.navigate(['/mis-solicitudes']);
        }
      },
      error: () => this.error = 'Credenciales incorrectas'
    });
  }
}
