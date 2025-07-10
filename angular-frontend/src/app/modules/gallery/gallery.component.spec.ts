import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule }         from '@angular/common';
import { GalleryComponent }     from './gallery.component';

describe('GalleryComponent', () => {
  let component: GalleryComponent;
  let fixture: ComponentFixture<GalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GalleryComponent ],
      imports:      [ CommonModule ]    // para *ngFor, ngClass…
    })
    .compileComponents();

    fixture   = TestBed.createComponent(GalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('default activeCategory should be "Interior"', () => {
    expect(component.activeCategory).toBe('Interior');
  });

  it('filtering should work', () => {
    component.images = [
      { src: 'a.jpg', alt: 'A', category: 'Interior' },
      { src: 'b.jpg', alt: 'B', category: 'Terraza' }
    ];
    component.selectCategory('Terraza');
    expect(component.filteredImages.length).toBe(1);
    expect(component.filteredImages[0].src).toBe('b.jpg');
  });
});
