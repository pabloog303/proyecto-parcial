import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Card } from '../../interfaces/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarjeta.component.html',
  styleUrls: ['./tarjeta.component.css']
})
export class TarjetaComponent {
  
  // Entrada: Recibe el objeto de la raza
  @Input() myCard!: Card; 

  // Entrada: Recibe el índice (no estrictamente necesario, pero se mantiene)
  @Input() indice!: number; 
  
  // Salida: Emite el objeto Card completo al hacer clic
  @Output() selectCard = new EventEmitter<Card>(); 

  /**
   * Emite la raza actual a MenuComponent para su selección detallada.
   */
  onSelectCard(): void {
    this.selectCard.emit(this.myCard); 
  }
}