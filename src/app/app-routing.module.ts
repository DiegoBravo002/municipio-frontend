import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { RegistroComponent } from './components/registro.component';
import { MisSolicitudesComponent } from './components/mis-solicitudes.component';
import { NuevaSolicitudComponent } from './components/nueva-solicitud.component';
import { AdminSolicitudesComponent } from './components/admin-solicitudes.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'mis-solicitudes', component: MisSolicitudesComponent },
  { path: 'nueva-solicitud', component: NuevaSolicitudComponent },
  { path: 'admin/solicitudes', component: AdminSolicitudesComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
