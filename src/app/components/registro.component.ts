import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html'
})
export class RegistroComponent {
  nombre = '';
  apellido = '';
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    const usuario = {
      nombre: this.nombre,
      apellido: this.apellido,
      email: this.email,
      password: this.password
    };
    this.authService.registro(usuario).subscribe(res => {
      this.authService.saveSession(res);
      this.router.navigate(['/mis-solicitudes']);
    });
  }
}
