import { Routes } from '@angular/router';
import {Home} from './feature/home/home';
import {Suscripcion} from './feature/suscripcion/suscripcion';

export const routes: Routes = [
  {path: '', component: Home},
  {path: 'suscripcion', component: Suscripcion},
];
