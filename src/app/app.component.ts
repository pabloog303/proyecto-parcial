import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importamos el LoginComponent y el MenuComponent (la Vista 2)
import { LoginComponent } from './components/login/login.component'; 
import { MenuComponent } from './components/menu/menu.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // Ya no usamos RouterOutlet ni MainContentComponent
  imports: [CommonModule, LoginComponent, MenuComponent], 
  templateUrl: './app.component.html', // Usaremos esta plantilla como contenedor
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  
  // Estado inicial: El usuario no ha iniciado sesión (Vista 1)
  isLoggedIn: boolean = false; 
  username: string | null = null; // Almacena el nombre de usuario

  /**
   * Se ejecuta cuando el LoginComponent emite un evento de inicio de sesión.
   * @param username El nombre de usuario introducido.
   */
  handleLoginSuccess(username: string): void {
    this.username = username;
    this.isLoggedIn = true; // Cambia el estado para mostrar el Contenido Principal
  }
}