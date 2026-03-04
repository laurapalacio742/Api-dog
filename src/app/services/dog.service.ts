import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DogService {
  private apiUrl = 'https://dog.ceo/api/breeds/image/random/12';

  constructor(private http: HttpClient) { }

  getDogs(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}