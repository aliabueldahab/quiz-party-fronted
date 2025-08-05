import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoomComponent } from './room.component';
import { LobbyComponent } from './lobby/lobby.component';
import { JoinComponent } from './join/join.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { CreateRoomComponent } from './creatroom/create-room/create-room.component';


const routes: Routes = [
  { path: 'room', component: RoomComponent }, 
  { path: 'join', component: JoinComponent },
  { path: 'lobby', component: LobbyComponent },
  { path: 'user-profile', component: UserProfileComponent },
  { path: 'create-room', component: CreateRoomComponent },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomRoutingModule { }
