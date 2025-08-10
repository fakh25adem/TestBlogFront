// angular import
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

// bootstrap import
import { NgbDropdownConfig } from '@ng-bootstrap/ng-bootstrap';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
interface Notification {
  type: string;
  message: string;
  time: Date;
  avatar?: string;
}
import { io, Socket } from 'socket.io-client';

@Component({
  selector: 'app-nav-right',
  imports: [SharedModule],
  templateUrl: './nav-right.component.html',
  styleUrls: ['./nav-right.component.scss'],
  providers: [NgbDropdownConfig]
})

export class NavRightComponent implements OnInit {
  // user: any = null; // ← l'utilisateur connecté
  // Nom: string;
  // Prenom: string;
  notifications: Notification[] = [];
  socket!: Socket;
  payload : any;
  constructor(
    private router: Router

  ) {
    const config = inject(NgbDropdownConfig);
    config.placement = 'bottom-right';
  }
  ngOnInit(): void {

    const token = localStorage.getItem('token');
    if (token) {
      this.payload = JSON.parse(atob(token.split('.')[1]));
    
    } 
    this.socket = io('http://localhost:4700');
    this.socket.emit('registerUser', this.payload?.id);
    this.socket.on('newNotification', (notif: Notification) => {
      console.log("notification",notif)
      this.notifications.unshift(notif);
    });
  }
  markAllRead() {
    this.notifications = [];
  }

  clearAll() {
    this.notifications = [];
  }
  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/auth/signin']);
  }
}
