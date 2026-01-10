import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookCheckout } from './book-checkout';

describe('BookCheckout', () => {
  let component: BookCheckout;
  let fixture: ComponentFixture<BookCheckout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookCheckout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookCheckout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
