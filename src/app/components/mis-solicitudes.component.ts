import { Component, OnInit } from '@angular/core';
import { SolicitudesService } from '../services/solicitudes.service';

@Component({
  selector: 'app-mis-solicitudes',
  templateUrl: './mis-solicitudes.component.html'
})
export class MisSolicitudesComponent implements OnInit {
  solicitudes: any[] = [];

  constructor(private solicitudesService: SolicitudesService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.solicitudesService.getMisSolicitudes().subscribe(data => {
      this.solicitudes = data;
    });
  }
}
