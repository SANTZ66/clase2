import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';  
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  texto: string = '';      
  lista: string[] = [];    

  agregarTexto() {
    if (this.texto.trim() === '') return;
    this.lista.push(this.texto);
    this.texto = ''; 
  }

  eliminarTexto(index: number) {
    this.lista.splice(index, 1); // elimina el elemento según el índice
  }
}
