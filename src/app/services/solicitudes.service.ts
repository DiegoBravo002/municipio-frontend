import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class SolicitudesService {

  private apiUrl = environment.apiUrl + '/solicitudes';

  constructor(private http: HttpClient, private authService: AuthService) { }

  getMisSolicitudes() {
    const user = this.authService.getUsuario();
    return this.http.get<any[]>(`${this.apiUrl}/mias/${user.idUsuario}`);
  }

  crearSolicitud(data: any) {
    const user = this.authService.getUsuario();
    const body = {
      idCiudadano: user.idUsuario,
      idCategoria: data.idCategoria,
      titulo: data.titulo,
      descripcion: data.descripcion,
      direccion: data.direccion
    };
    return this.http.post<any>(`${this.apiUrl}`, body);
  }

  getTodas() {
    return this.http.get<any[]>(`${this.apiUrl}/todas`);
  }

  cambiarEstado(idSolicitud: number, estado: string) {
    return this.http.put<any>(`${this.apiUrl}/${idSolicitud}/estado?estado=${estado}`, {});
  }

  asignarResponsable(idSolicitud: number, idResponsable: number) {
    return this.http.put<any>(`${this.apiUrl}/${idSolicitud}/responsable?idResponsable=${idResponsable}`, {});
  }
}
