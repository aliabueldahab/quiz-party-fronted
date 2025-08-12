import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lobby',
  templateUrl: './lobby.component.html',
  styleUrls: ['./lobby.component.sass']
})
export class LobbyComponent {
  constructor(private router:Router){}
   username = localStorage.getItem('username') ?? '';
    userprofile(){
      this.router.navigate(['room/user-profile'])
    }

    createRoom(){
      localStorage.removeItem('room_code');
      this.router.navigate(['room/create-room'])
    }

}
