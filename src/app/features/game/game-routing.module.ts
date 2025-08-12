import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GameComponent } from './game.component';
import { PlayComponent } from './play/play.component';

const routes: Routes = [{ path: 'game', component: GameComponent },
  { path: 'playgame/:room_code', component: PlayComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GameRoutingModule { }
