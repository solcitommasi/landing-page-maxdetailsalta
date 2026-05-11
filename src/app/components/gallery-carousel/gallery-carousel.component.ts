import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery-carousel.component.html',
  styleUrls: ['./gallery-carousel.component.css']
})
export class GalleryCarouselComponent {
  @ViewChild('viewport') viewport!: ElementRef<HTMLDivElement>;

  baseImages = [
    'carrousel1.png',
    'carrousel2.png',
    'carrousel3.png',
    'carrousel4.png',
    'carrousel5.png',
    'carrousel6.png'
  ];

  /* Repetimos las imágenes para crear un efecto infinito continuo */
  images = Array(100).fill(this.baseImages).flat();

  scroll(direction: number) {
    if (this.viewport) {
      const el = this.viewport.nativeElement;
      const scrollAmount = el.clientWidth / 2;
      el.scrollBy({ left: scrollAmount * direction, behavior: 'smooth' });
    }
  }
}
