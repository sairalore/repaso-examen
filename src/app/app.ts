import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Lista} from './features/lista/lista';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Lista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('repaso-examen');
}
