import {Component, getNgModuleById, inject} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-mailing',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './mailing.html',
  styleUrl: './mailing.css'
})
export class Mailing {
  formBuilder = inject(FormBuilder);
  contactForm = this.formBuilder.group({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    asunto: new FormControl('', [Validators.required, Validators.minLength(5)]),
    mensaje: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });
  mensajeEnviado = false;

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Formulario enviado:', this.contactForm.value);
      this.mensajeEnviado = true;
      setTimeout(() => {
        this.mensajeEnviado = false;
        this.contactForm.reset();
      }, 3000);
    }
  }

  get nombre() { return this.contactForm.get('nombre'); }
  get email() { return this.contactForm.get('email'); }
  get asunto() { return this.contactForm.get('asunto'); }
  get mensaje() { return this.contactForm.get('mensaje'); }
}
