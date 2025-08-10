// angular import
import { Component, Input, output } from '@angular/core';
import { RouterModule } from '@angular/router';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-nav-logo',
  imports: [SharedModule, RouterModule],
  templateUrl: './nav-logo.component.html',
  styleUrls: ['./nav-logo.component.scss']
})
export class NavLogoComponent {
  payload : any;
  nom: string = '';
  prenom: string = '';
  @Input() navCollapsed: boolean;
  NavCollapse = output();
  windowWidth = window.innerWidth;

  // public method
  navCollapse() {
    if (this.windowWidth >= 992) {
      this.navCollapsed = !this.navCollapsed;
      this.NavCollapse.emit();
    }
  }
  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.payload = JSON.parse(atob(token.split('.')[1]));
      this.nom = this.payload.nom || '';
    this.prenom = this.payload.prenom || '';
    } 
  }
}
