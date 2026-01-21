import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, RouterModule } from '@angular/router';

/**
 * Componente principal (Root) de la aplicación.
 * Desde aquí se orquesta el resto de la aplicación y se define el layout base.
 */
@Component({
  selector: 'app-root', // El selector que se encuentra en index.html
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterModule, RouterLink, RouterLinkActive, RouterOutlet]
})
export class App {
  /**
   * Los 'Signals' son una forma moderna de manejar el estado reactivo en Angular.
   * Cuando el valor cambia, Angular actualiza automáticamente la vista.
   */
  protected readonly title = signal('Sistema de Inventario');
}

