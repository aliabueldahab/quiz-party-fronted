import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
 
  constructor(private http:HttpClient) {}
  reseteUsername(dataToresetusername:any){
    return this.http.post('http://localhost:8000/api/auth/reset-username' , dataToresetusername )
  }

    resetepassword(dataToresetpassword:any){
    return this.http.post('http://localhost:8000/api/auth/reset-password' , dataToresetpassword )
  }

  sendTpoics(){
    return this.http.post('http://localhost:8000/api/auth/creatRoom' , {})
  }

  connectToStartGame(dataToConnectGame:any){
    return this.http.post('http://localhost:8000/api/auth/start-game' , dataToConnectGame)
  }

    private questions: any;

  setQuestions(data: any) {
    this.questions = data;
  }

  getQuestions() {
    return this.questions;
  }
}
