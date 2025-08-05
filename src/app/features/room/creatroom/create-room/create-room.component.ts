import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RoomService } from 'src/app/core/services/room.service';
import { SocketService } from 'src/app/core/services/socket.service';

@Component({
  selector: 'app-create-room',
  templateUrl: './create-room.component.html',
  styleUrls: ['./create-room.component.scss'],
})
export class CreateRoomComponent implements OnInit {
  roomcode: string | null = null;
  room: any;
  copied = false;
  joinedUsers: any[] = [];
 

  constructor(
    private roomserivce: RoomService,
    private router: Router,
    private toastr: ToastrService,
    private socket: SocketService
  ) {}

  ngOnInit(): void {
    const storedRoomCode = localStorage.getItem('room_code');
    const storedUser = localStorage.getItem('user');
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;
    const userName = parsedUser?.username || 'Anonymous';
    const userId = parsedUser?.userId;
   

    if (!userId) {
      this.toastr.error('User ID not found');
      return;
    }

    if (storedRoomCode) {
      this.roomcode = storedRoomCode;
      this.socket.joinRoom(this.roomcode, userId);
    } else {
      this.roomserivce.sendTpoics().subscribe({
        next: (res) => {
          this.room = res;
          this.roomcode = this.room.room_code;
          localStorage.setItem('room_code', this.roomcode!);
          this.socket.joinRoom(this.roomcode!, userId);
        },
        error: () => this.toastr.error('Failed to create room'),
      });
    }

    this.socket.onRoomUsers().subscribe((users) => {
      this.joinedUsers = users
    
      console.log(' Users in room:', users);
    });

  }

  copyRoomCode() {
    if (!this.roomcode) return;

    navigator.clipboard
      .writeText(this.roomcode)
      .then(() => {
        this.copied = true;
        this.toastr.success('Room code copied!');
        setTimeout(() => (this.copied = false), 1000);
      })
      .catch(() => {
        this.toastr.error('Failed to copy the room code.');
      });
  }
}
