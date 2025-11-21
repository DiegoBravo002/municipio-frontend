import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { SolicitudesService } from '../services/solicitudes.service';

@Component({
  selector: 'app-nueva-solicitud',
  templateUrl: './nueva-solicitud.component.html'
})
export class NuevaSolicitudComponent {
  titulo = '';
  descripcion = '';
  direccion = '';
  idCategoria = 1;

  errores: string[] = [];

  constructor(
    private solicitudesService: SolicitudesService,
    private router: Router
  ) {}

  onSubmit(form: NgForm) {
    this.errores = [];

    if (!this.titulo || this.titulo.trim().length === 0) {
      this.errores.push('Falta título');
    }
    if (!this.descripcion || this.descripcion.trim().length === 0) {
      this.errores.push('Falta descripción');
    }
    if (!this.direccion || this.direccion.trim().length === 0) {
      this.errores.push('Falta dirección');
    }
    if (!this.idCategoria || this.idCategoria <= 0) {
      this.errores.push('Falta categoría válida');
    }

    // Si hay errores, mostramos alerta y NO enviamos al backend
    if (this.errores.length > 0) {
      alert(this.errores.join('\n')); // Ej: "Falta dirección"
      return;
    }

    const data = {
      idCategoria: this.idCategoria,
      titulo: this.titulo,
      descripcion: this.descripcion,
      direccion: this.direccion
    };

    this.solicitudesService.crearSolicitud(data).subscribe(() => {
      this.router.navigate(['/mis-solicitudes']);
    });
  }
}
