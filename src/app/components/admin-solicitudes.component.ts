import { Component, OnInit } from '@angular/core';
import { SolicitudesService } from '../services/solicitudes.service';

@Component({
  selector: 'app-admin-solicitudes',
  templateUrl: './admin-solicitudes.component.html'
})
export class AdminSolicitudesComponent implements OnInit {
  solicitudes: any[] = [];
  nuevoEstado = 'EN_PROCESO';
  idResponsable = 1;

  constructor(private solicitudesService: SolicitudesService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.solicitudesService.getTodas().subscribe(data => {
      this.solicitudes = data;
    });
  }

  cambiarEstado(id: number) {
    this.solicitudesService.cambiarEstado(id, this.nuevoEstado).subscribe(() => this.cargar());
  }

  asignarResponsable(id: number) {
    this.solicitudesService.asignarResponsable(id, this.idResponsable).subscribe(() => this.cargar());
  }
}
