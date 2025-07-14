import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule }                    from '@angular/common';
import { RouterModule }                    from '@angular/router';

import { NavbarComponent }                 from '../../shared/components/navbar/navbar.component';
import { FooterComponent }                 from '../../shared/components/footer/footer.component';

interface GalleryImage {
  src: string;
  category: 'Interior' | 'Terraza' | 'Platos' | 'Postres';
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    FooterComponent
  ],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  categories: GalleryImage['category'][] = ['Interior', 'Terraza', 'Platos', 'Postres'];
  activeCategory: GalleryImage['category'] = 'Interior';

  images: GalleryImage[] = [
    // Interior
    { src: '/assets/img/imgGallery/galery1.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery2.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery3.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery4.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery5.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery6.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery7.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery8.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery9.jpg',  category: 'Interior' },
    { src: '/assets/img/imgGallery/galery10.jpg', category: 'Interior' },
    { src: '/assets/img/imgGallery/galery11.jpg', category: 'Interior' },
    { src: '/assets/img/imgGallery/galery12.jpg', category: 'Interior' },
    { src: '/assets/img/imgGallery/interior1.webp', category: 'Interior' },

    // Terraza
    { src: '/assets/img/imgGallery/terraza1.jpg', category: 'Terraza' },
    { src: '/assets/img/imgGallery/terraza2.jpg', category: 'Terraza' },
    { src: '/assets/img/imgGallery/terraza3.jpg', category: 'Terraza' },
    { src: '/assets/img/imgGallery/terraza4.jpg', category: 'Terraza' },

    // Platos
    { src: '/assets/img/imgGallery/platogal1.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal2.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal3.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal4.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal5.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal6.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal7.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal8.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal9.jpg',  category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal10.jpg', category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal11.jpg', category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal12.jpg', category: 'Platos' },
    { src: '/assets/img/imgGallery/platogal13.jpg', category: 'Platos' },

    // Postres
    { src: '/assets/img/imgGallery/postregal1.jpeg', category: 'Postres' },
    { src: '/assets/img/imgGallery/postregal2.jpg',   category: 'Postres' }
  ];

  filteredImages: GalleryImage[] = [];

  // Lightbox state
  lightboxOpen = false;
  currentIndex = 0;

  ngOnInit(): void {
    this.updateFilter();
  }

  selectCategory(cat: GalleryImage['category']) {
    this.activeCategory = cat;
    this.updateFilter();
  }

  private updateFilter() {
    this.filteredImages = this.images.filter(i => i.category === this.activeCategory);
  }

  openLightbox(index: number) {
    this.currentIndex = index;
    this.lightboxOpen = true;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex + this.filteredImages.length - 1) % this.filteredImages.length;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.filteredImages.length;
  }

  closeLightbox() {
    this.lightboxOpen = false;
  }

  @HostListener('window:keyup.escape') onEscape() {
    this.closeLightbox();
  }
}
