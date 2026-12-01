import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-saludo',                // Se usa como <app-saludo>...</app-saludo>
  standalone: true,
  template: `
    <!-- Recibimos "contador" del padre y lo mostramos -->
    <section>
      <h2>👋 Componente Saludo</h2>
      <p>El contador vale: <strong>{{ contador }}</strong></p>

      <!-- Al hacer clic emitimos un evento al componente padre -->
      <button (click)="sumar()">+1</button>
    </section>
  `,
  styleUrls: ['./saludo.component.css']
})  
export class SaludoComponent {
  // @Input  -> el PADRE nos manda este dato
  // En el HTML del padre se ve así: <app-saludo [contador]="valor"></app-saludo>
  @Input() contador: number = 0;

  // @Output -> nosotros emitimos un evento hacia el PADRE
  // En el HTML del padre se ve así: <app-saludo (incrementar)="..."></app-saludo>
  @Output() incrementar = new EventEmitter<number>();

  sumar() {
    // Cuando emitimos, el padre recibe el nuevo valor y decide qué hacer.
    this.incrementar.emit(this.contador + 1);
  }
}
