import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomRoutingModule } from './room-routing.module';
import { RoomComponent } from './room.component';
import { JoinComponent } from './join/join.component';
import { LobbyComponent } from './lobby/lobby.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { CreateRoomComponent } from './creatroom/create-room/create-room.component';


@NgModule({
  declarations: [
    RoomComponent,
    JoinComponent,
    LobbyComponent,
    UserProfileComponent,
    CreateRoomComponent
  ],
  imports: [
    CommonModule,
    RoomRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
  ]
})
export class RoomModule { }
