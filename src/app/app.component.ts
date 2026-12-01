
import { Component, signal } from '@angular/core';
import { SaludoComponent } from './saludo/saludo.component';
import { FormsModule } from '@angular/forms';
import { ListaComponent } from './lista/lista.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SaludoComponent, FormsModule, ListaComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  contador = signal(0);

  titulo = 'Hola, este es tu primer proyecto Angular.';

  frutas = ['Manzana', 'Banano', 'Pera', 'Mango', 'Fresa', 'Piña', 'Cereza', 'Kiwi', 'Sandía', 'Melón'];

  colorFondo = '#e3f2fd';

  cambiarTitulo() {
    this.titulo = '¡El título ha cambiado! Has hecho clic a las ' + new Date().toLocaleTimeString();
  }

  contadorActualizado(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }

  reset() {
  this.contador.set(0);
}
}
