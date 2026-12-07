# LABORATORIO ANGULAR

## Button 1

En el html asignamos la funcion `onConcatMap`, que se pone en marcha al hacer click sobre el botón.

En el archivo app.ts recogemos el funcionamiento de cada uno de los botones.

1. Declaramos un nuevo obsarvable que solo se usará dentro de nuestra `class App`:
   `private readonly concatClick = new Subject<void>()`

2. Creamos un constructor. Dentro indicamos la acción de nuestro click. En este caso usamos `concatMap`, indicando que se active teniendo en cuenta un timer. Nos suscribimos y emitimos una respuesta por consola:

```
constructor() {
    this.concatClick
      .pipe(concatMap(() => this.myTimerApi()))
      .subscribe((response) => console.log(response));
}
```

3. Creamos la funcion `onConcatMap` para conectar el html con la funcionalidad del click.

```
onConcatMap() {
    console.log(`${new Date().toLocaleTimeString()} Botón 1 pulsado: click en cola`);
    this.concatClick.next();
  }
```

4. Creamos la función que hace simula una API que responde tras 2 segundos de espera. Es privada, ya que se usa solo en esta clase. Nos servirá para todos los botones.

```
private myTimerApi(): Observable<string> {
    console.log(`${new Date().toLocaleTimeString()} Petición a la API iniciada`);
    return of(`${new Date().toLocaleTimeString()} Respuesta de la API`).pipe(delay(2000));
  }
```

**Al hacer click sobre el BUTTON 1 de manera reiterada, cada una de las peticiones entra en cola, y las completa estrictamente una detrás de otra, una vez transcurren los 2 segundos que hemos configurado en myTimerApi.**

## Button 2

Al igual que con el Button 1 vamos a necesitar un observable, suscribirnos dentro del constructor que ya hemos creado y hacer la petición a la Api.

En el html este botón llama a la función `onMergeMap`.

1. Declaramos el observable de forma privada: `private readonly mergeClick = new Subject<void>()`

2. Nos suscribirmos desde el constructor.

```
constructor() {

    this.mergeClick
      .pipe(mergeMap(() => this.myTimerApi()))
      .subscribe((response) => console.log(response));

  }
```

3. Conectamos el botón con su funcionalidad.

```
onMergeMap() {
  console.log(`${new Date().toLocaleTimeString()} Botón 2 pulsado: click en paralelo`);
  this.mergeClick.next();
}
```

**Al hacer click sobre el BUTTON 2 de manera reiterada, se completan las peticiones de forma simultanea.**

## Button 3

Repetimos la misma estructura que en los dos anteriores casos. Aquí usamos la función `switchMap`.

**Al hacer click sobre el BUTTON 3 de manera reiterada, se reinicia el tiempo de espera de 2 segundos. Cuando paramos de hacer click es cuando se cumple el tiempo que marca la Api y se ejecuta una única respuesta.**

## Button 4

De nuevo, seguimos la misma estructura, ahora con la función `exhaustMap`.

**Al hacer click sobre el BUTTON 4 de manera reiterada, se bloquea la acción. Obtenemos la respuesta una vez pasan los 2 segundos, pero continuan entrando peticiones que se bloquean hasta que vuelve a pasar el tiempo establecido.**
