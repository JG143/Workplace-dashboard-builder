import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  getWeather(): Observable<any> {
    return of({
      city: 'Delhi',
      temp: 32,
      condition: 'Sunny'
    }).pipe(delay(800));
  }
}
