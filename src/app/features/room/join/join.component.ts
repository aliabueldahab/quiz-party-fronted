import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SocketService } from 'src/app/core/services/socket.service';

@Component({
  selector: 'app-join',
  templateUrl: './join.component.html',
  styleUrls: ['./join.component.scss']
})
export class JoinComponent {
  userdata:any
  dataToJoinRoom!:FormGroup
  constructor(private fb:FormBuilder , private socketService:SocketService , private router:Router){
    this.dataToJoinRoom = fb.group({
      room_code:['' , Validators.required]
    })
  }

  joinRoom(){
   const userdata = localStorage.getItem('user');
   const user = userdata ? JSON.parse(userdata) : null;
    const userId = user.userId;
    if(this.dataToJoinRoom.valid  && user && userId){
      const formdata = this.dataToJoinRoom.value;
     const room_code = formdata.room_code
      this.socketService.joinRoom(room_code , userId)

    }
    else {
    console.warn('⚠️ Missing form data or user ID')
  }

  this.socketService.onJoinSuccess(data => {
  console.log('✅ Joined room:', data)
    const roomId = data.room_id;
  const roomCode = data.room_code;
  const userName = data.user_name;

  localStorage.setItem('room_id', roomId);
  localStorage.setItem('room_code', roomCode);
  localStorage.setItem('user_name', userName);
  this.router.navigate(['room/create-room'])
})

this.socketService.onJoinError(error => {
  console.error('❌ Error joining room:', error)
})

this.socketService.onUserJoined(data => {
  console.log('👤 Someone joined:', data.username)

})
  }


  
}
