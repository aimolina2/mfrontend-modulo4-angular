import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { concatMap, delay, Observable, of, range, Subject } from 'rxjs';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mfrontend-modulo4-angular');

  private readonly concatClick = new Subject<void>();

  constructor() {
    this.concatClick
      .pipe(concatMap(() => this.myTimerApi()))
      .subscribe((response) => console.log(response));
  }

  onConcatMap() {
    console.log(`${new Date().toLocaleTimeString()} Botón pulsado`);
    this.concatClick.next();
  }

  private myTimerApi(): Observable<string> {
    console.log(`${new Date().toLocaleTimeString()} Petición a la API iniciada`);
    return of(`${new Date().toLocaleTimeString()} Respuesta de la API`).pipe(delay(2000));
  }
}
