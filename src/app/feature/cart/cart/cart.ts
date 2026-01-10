import {Component, inject, OnChanges, OnDestroy, OnInit, SimpleChanges} from '@angular/core';
import {CartApi} from '../../services/cart-api';
import {Subscription} from 'rxjs';
import {Book} from '../../book/book.model';
import {Router} from '@angular/router';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [
    CurrencyPipe
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit, OnChanges, OnDestroy{
  cartApi:CartApi = inject(CartApi);
  private cartSubscription!: Subscription;
  librosSeleccionados: Book[] = [];
  precioTotal: number = 0;

  constructor( private router: Router
  ) { }
  ngOnInit(): void {
    this.cartSubscription = this.cartApi.cartItems$.subscribe(items => {
      this.librosSeleccionados = items;
      console.log('CartComponent: Elementos actualizados en el carrito:', this.librosSeleccionados);
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    // Escuchar cambios en selectedBooks para recalcular el total
    if (changes['librosSeleccionados']) {
      this.calcularTotal();
    }
  }

  calcularTotal(): number {
    this.precioTotal = this.librosSeleccionados.reduce((sum, book) => sum + book.precio, 0);
    return this.precioTotal;
  }

  removeFromCart(book: Book): void {
    this.cartApi.removeFromCart(book);
  }

  checkout(): void {
    if (this.librosSeleccionados.length > 0) {
      this.router.navigate(['bookCheckout']);
    } else {
      alert('Tu carrito está vacío. ¡Añade libros antes de proceder!');
    }
  }

  seguirComprando(){
    this.router.navigate(['bookCardList']);
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }
}
