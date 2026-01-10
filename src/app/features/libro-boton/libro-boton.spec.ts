import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibroBoton } from './libro-boton';

describe('LibroBoton', () => {
  let component: LibroBoton;
  let fixture: ComponentFixture<LibroBoton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibroBoton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibroBoton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
