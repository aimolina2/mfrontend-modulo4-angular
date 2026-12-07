import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  concatMap,
  delay,
  exhaustMap,
  mergeMap,
  Observable,
  of,
  range,
  Subject,
  switchMap,
} from 'rxjs';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mfrontend-modulo4-angular');

  private readonly concatClick = new Subject<void>();
  private readonly mergeClick = new Subject<void>();
  private readonly switchClick = new Subject<void>();
  private readonly exhaustClick = new Subject<void>();

  constructor() {
    this.concatClick
      .pipe(concatMap(() => this.myTimerApi()))
      .subscribe((response) => console.log(response));

    this.mergeClick
      .pipe(mergeMap(() => this.myTimerApi()))
      .subscribe((response) => console.log(response));

    this.switchClick
      .pipe(switchMap(() => this.myTimerApi()))
      .subscribe((response) => console.log(response));

    this.exhaustClick
      .pipe(exhaustMap(() => this.myTimerApi()))
      .subscribe((response) => console.log(response));
  }

  onConcatMap() {
    console.log(`${new Date().toLocaleTimeString()} Botón 1 pulsado: click en cola`);
    this.concatClick.next();
  }

  onMergeMap() {
    console.log(`${new Date().toLocaleTimeString()} Botón 2 pulsado: click en paralelo`);
    this.mergeClick.next();
  }

  onSwitchMap() {
    console.log(`${new Date().toLocaleTimeString()} Botón 3 pulsado: click reiniciado`);
    this.switchClick.next();
  }

  onExhaustMap() {
    console.log(`${new Date().toLocaleTimeString()} Botón 4 pulsado: click bloqueado`);
    this.exhaustClick.next();
  }

  private myTimerApi(): Observable<string> {
    console.log(`${new Date().toLocaleTimeString()} Petición a la API iniciada`);
    return of(`${new Date().toLocaleTimeString()} Respuesta de la API`).pipe(delay(2000));
  }
}
