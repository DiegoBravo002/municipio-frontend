import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login.component';
import { RegistroComponent } from './components/registro.component';
import { MisSolicitudesComponent } from './components/mis-solicitudes.component';
import { NuevaSolicitudComponent } from './components/nueva-solicitud.component';
import { AdminSolicitudesComponent } from './components/admin-solicitudes.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegistroComponent,
    MisSolicitudesComponent,
    NuevaSolicitudComponent,
    AdminSolicitudesComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
