import {Component, inject} from '@angular/core';
import {BookApi} from '../../services/book-api';
import {Book} from '../book.model';
import {NgOptimizedImage} from '@angular/common';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {CartApi} from '../../services/cart-api';


@Component({
  selector: 'app-book-card-list',
  imports: [
    NgOptimizedImage,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './book-card-list.html',
  styleUrl: './book-card-list.css',
})
export class BookCardList {
  bookApi= inject(BookApi);
  cartApi= inject(CartApi);
  libros : Book[] = this.bookApi.obtenerLibros();

  addToCart(item:Book) {
    this.cartApi.addToCart(item);
  }
}
