import {Component, inject, OnInit, SimpleChanges} from '@angular/core';
import {Book} from '../book.model';
import {Router} from '@angular/router';
import {CartApi} from '../../services/cart-api';
import {Subscription} from 'rxjs';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-book-checkout',
  imports: [
    CurrencyPipe
  ],
  templateUrl: './book-checkout.html',
  styleUrl: './book-checkout.css',
})
export class BookCheckout implements OnInit{
  cartApi:CartApi = inject(CartApi);
  private cartSubscription!: Subscription;
  librosSeleccionados: Book[] = [];
  precioTotal: number = 0;
  numeroFactura: string = '';
  fechaEntrega: string = '';
  private router: Router = new Router;

  ngOnInit(): void {
    this.cartSubscription = this.cartApi.cartItems$.subscribe(items => {
      this.librosSeleccionados = items;
      console.log('CartComponent: Elementos actualizados en el carrito:', this.librosSeleccionados);
      this.calcularTotal();
      this.generarDetallesFactura();
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    // Escuchar cambios en selectedBooks para recalcular el total
    if (changes['librosSeleccionados']) {
      this.calcularTotal();
      this.generarDetallesFactura();
    }
  }

  calcularTotal(): void {
    this.precioTotal = this.librosSeleccionados.reduce((sum, book) => sum + book.precio, 0);
  }

  generarDetallesFactura(): void {
    this.numeroFactura = 'NEXUS-' + Math.floor(Math.random() * 1000000);
    const date = new Date();
    date.setDate(date.getDate() + 3); // Entrega en 3 días
    this.fechaEntrega = date.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  enviarRegresarInicio(){
    this.router.navigate(['cart']);
  }
}
