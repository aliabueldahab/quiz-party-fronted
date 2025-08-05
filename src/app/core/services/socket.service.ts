import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { io, Socket } from 'socket.io-client'

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket
  private readonly SERVER_URL = 'http://localhost:8000'

  constructor() {
    this.socket = io(this.SERVER_URL)
  }

  joinRoom(room_code: string, user_id: string) {
    this.socket.emit('join_room', { room_code, user_id })
  }
  onJoinSuccess(callback: (data: any) => void) {
    this.socket.on('join_success', callback)
  }

  onJoinError(callback: (data: any) => void) {
    this.socket.on('join_error', callback)
  }

listenToJoinedUsers(): Observable<any> {
  return new Observable(observer => {
    this.socket.on('user_joined', (data) => {
      observer.next(data)
    })
  })
}

onRoomUsers(): Observable<any[]> {
  return new Observable(observer => {
    this.socket.on('room_users', (data) => {
      observer.next(data)
    })
  })
}




  onUserJoined(callback: (data: any) => void) {
    this.socket.on('user_joined', callback)
  }
}
