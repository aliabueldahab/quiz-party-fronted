import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
  qusetions:any;
  sendDataToAi!: FormGroup;
  connectiondatarespos: any;
  storedRoomCode = localStorage.getItem('room_code');

  constructor(
    private roomserivce: RoomService,
    private router: Router,
    private toastr: ToastrService,
    private socket: SocketService,
    private fb: FormBuilder
  ) {
    this.sendDataToAi = fb.group({
      room_code: this.storedRoomCode,
      topic: ['', Validators.required],
      number_of_questions: ['5', Validators.required],
    });
  }

  submit() {
    if (this.sendDataToAi.valid) {
      const formData = this.sendDataToAi.value;
      this.roomserivce.connectToStartGame(formData).subscribe({
        next: (res) => {
          this.connectiondatarespos = res;
          console.log(this.connectiondatarespos);
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  storedUser = localStorage.getItem('user');
  user = this.storedUser ? JSON.parse(this.storedUser) : null;
  ngOnInit(): void {
    const parsedUser = this.storedUser ? JSON.parse(this.storedUser) : null;
    const userName = parsedUser?.username || 'Anonymous';
    const userId = parsedUser?.userId;

    console.log('Parsed User:', parsedUser);

    if (!userId) {
      this.toastr.error('User ID not found');
      return;
    }

    if (this.storedRoomCode) {
      this.roomcode = this.storedRoomCode;
      this.socket.joinRoom(this.roomcode, userId);
      this.sendDataToAi.patchValue({ room_code: this.roomcode });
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
      this.joinedUsers = users;
      console.log(' Users in room:', users);
    });

   
    this.socket.listenGameStarted().subscribe((data) => {
  console.log('Game started:', data);
  this.qusetions = data; 
  this.roomserivce.setQuestions(this.qusetions)
  console.log(this.qusetions);
    this.router.navigate(['game/playgame' , this.roomcode], {
    state: { questions: data.questions, topic: data.topic },
  });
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
