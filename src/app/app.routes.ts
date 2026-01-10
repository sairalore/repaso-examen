import { Routes } from '@angular/router';
import {Home} from './feature/landing/home/home';
import {Suscripcion} from './feature/suscripcion/suscripcion';
import {BookCardList} from './feature/book/book-card-list/book-card-list';
import {Cart} from './feature/cart/cart/cart';
import {NotFound} from './feature/landing/not-found/not-found';
import {Contact} from './feature/contact/contact/contact';
import {About} from './feature/about/about/about';
import {Mailing} from './feature/contact/mailing/mailing';
import {Mapping} from './feature/contact/mapping/mapping';
import {BookCheckout} from './feature/book/book-checkout/book-checkout';

export const routes: Routes = [
  {path: '', component: Home},
  {path: 'about', component: About },
  {path: 'contact', component: Contact,
    children: [
      {path: '', component: Mailing},
      {path: 'mapping', component: Mapping},
    ]},
  {path: 'notFound', component: NotFound},
  {path: 'cartPathParam/:id', component: Cart},
  {path: 'cart', component: Cart},
  {path: 'bookCardList', component: BookCardList},
  {path: 'bookCheckout', component: BookCheckout},
  {path: 'suscripcion', component: Suscripcion},
  {path: '**', redirectTo:'notFound'},
];
