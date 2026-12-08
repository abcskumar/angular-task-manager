
import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpEvent,
  HttpEventType,
  HttpResponse
} from '@angular/common/http';
import { Observable, filter, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {

  private url = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) {}

  // GET request
  getTasks(): Observable<any[]> {
    return this.http.get<any[]>(this.url).pipe(
      map(tasks => tasks)
    );
  }

  // POST request with RxJS status filtering
  addTask(task: any): Observable<HttpResponse<any>> {
    return this.http.post<any>(
      this.url,
      task,
      { observe: 'response' }
    ).pipe(
      filter((event): event is HttpResponse<any> =>
        event.type === HttpEventType.Response &&
        event.status === 201
      )
    );
  }
}
