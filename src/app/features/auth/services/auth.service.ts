import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient){}

  register(userDataFromLogin:any):Observable<any>{
    return this.http.post('http://localhost:8000/api/auth/register' , userDataFromLogin).pipe(
      catchError((err) => {
        console.log(err);
        return throwError(()=> new Error('Something went wrong while register'))
      })
    )
  }



  
  login(userDataFromLogin:any):Observable<any>{
    return this.http.post('http://localhost:8000/api/auth/login' , userDataFromLogin).pipe(
      catchError((err) => {
        console.log(err);
        return throwError(()=> new Error('Something went wrong while login'))
      })
    )
  }

}


