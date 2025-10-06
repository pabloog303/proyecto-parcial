import { Component } from '@angular/core'; 
import { TarjetaComponent } from "../tarjeta/tarjeta.component";
import { Card } from '../../interfaces/card';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [TarjetaComponent, FormsModule, CommonModule], 
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {

  razas: Card[] = [
    {
      img: 'assets/golden.jpg',
      title: 'Golden Retriever',
      description: 'Perro de familia amigable y cariñoso, ideal para niños y actividades al aire libre.',
      ingredients: ['Esperanza de vida: 10-12 años', 'Temperamento: Amigable', 'Peso: 25-34 kg']
    },
    {
      img: 'assets/dalmata.jpg',
      title: 'Dálmata',
      description: 'Raza conocida por su pelaje manchado y su energía. Requiere mucho ejercicio y atención.',
      ingredients: ['Esperanza de vida: 11-13 años', 'Temperamento: Enérgico', 'Peso: 20-30 kg']
    },
    {
      img: 'assets/caniche.jpg',
      title: 'Caniche (Poodle)',
      description: 'Raza muy inteligente y elegante. Su pelo rizado es hipoalergénico.',
      ingredients: ['Esperanza de vida: 12-15 años', 'Temperamento: Inteligente', 'Peso: Varía según el tamaño']
    }
  ];

  ingredientesSeleccionados: string[] = this.razas[0].ingredients; 
  razaSeleccionada: Card = this.razas[0]; 

  formularioVisible = false;
  nombreRaza = "";
  descripcionRaza = "";
  imagenRaza = "";
  ingredientesRaza = "";

  seleccionarRaza(raza: Card): void { 
    this.ingredientesSeleccionados = raza.ingredients;
    this.razaSeleccionada = raza; 
  }

  guardarRaza(): void { }
  fliptarFormulario(): void { }
}