import { Component } from '@angular/core';
import {BookApi} from '../service/book-api';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-lista',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
  bookApi = new BookApi();
  libros = this.bookApi.obtenerLibros();

}
