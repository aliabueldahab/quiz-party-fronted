import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const validtoken = localStorage.getItem('token')
    console.log('Interceptor token:', validtoken);
    request = request.clone({
      setHeaders:{
           Authorization: `Bearer ${validtoken}`
      }
    })
    return next.handle(request);
  }
}
