  import { NgModule } from '@angular/core';
  import { RouterModule, Routes } from '@angular/router';

  const routes: Routes = [
    { path: 'auth', loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule) }, 
    { path: 'game', loadChildren: () => import('./features/game/game.module').then(m => m.GameModule) },
    { path: 'room', loadChildren: () => import('./features/room/room.module').then(m => m.RoomModule) },
    { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
    { path: '**', redirectTo: ' auth/login' },
    ];

  @NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }
