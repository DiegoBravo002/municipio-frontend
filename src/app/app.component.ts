import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Municipio Santa Clara';

  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}
