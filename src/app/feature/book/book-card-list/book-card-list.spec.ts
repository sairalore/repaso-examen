import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookCardList } from './book-card-list';

describe('BookCardList', () => {
  let component: BookCardList;
  let fixture: ComponentFixture<BookCardList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookCardList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookCardList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
