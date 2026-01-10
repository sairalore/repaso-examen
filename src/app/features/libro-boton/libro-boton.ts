
import {BookApi} from '../service/book-api';
import {Component} from '@angular/core';
@Component({
  selector: 'app-libro-boton',
  imports: [],
  templateUrl: './libro-boton.html',
  styleUrl: './libro-boton.css',
})
export class LibroBoton {
bookApi = new BookApi();
libros = this.bookApi.obtenerLibros();
totalLibros =this.libros.length;
enviarTotalLibros() {
  console.log(this.totalLibros);
}
}
