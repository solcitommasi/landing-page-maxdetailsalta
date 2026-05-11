import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface IReview {
  name: string;
  text: string;
  stars: string;
}

@Component({
  selector: 'app-reviews-marquee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews-marquee.component.html',
  styleUrls: ['./reviews-marquee.component.css']
})
export class ReviewsMarqueeComponent {
  reviews: IReview[] = [
    {
      name: 'Rocio Nazr Garcia',
      text: 'Excelente atención de parte del personal. Muy recomendables.',
      stars: '★★★★★'
    },
    {
      name: 'Diego Quiroga',
      text: 'Buena ubicación, muy amable el dueño y excelentes precios',
      stars: '★★★★★'
    },
    {
      name: 'Gonzalo Alejandro Flores',
      text: 'Son unos maestros en lo que hacen. Gente de primera.',
      stars: '★★★★★'
    },
    {
      name: 'Isidro Martinez',
      text: 'Excelente trabajo en un parabrisas viejo que lo pulieron!',
      stars: '★★★★★'
    },
    {
      name: 'Agustin Echenique',
      text: 'Variedad de productos y excelente atención',
      stars: '★★★★★'
    },
    {
      name: 'Nicolas Nazr',
      text: 'Excelente atención',
      stars: '★★★★★'
    },
    {
      name: 'Saro Danielian',
      text: 'Son profesionales y muy amables',
      stars: '★★★★★'
    },
    {
      name: 'Lauro Paz',
      text: 'Muy buena atención',
      stars: '★★★★★'
    }
  ];

  get firstRow() {
    return this.reviews.slice(0, 4);
  }

  get secondRow() {
    return this.reviews.slice(4);
  }

  // Helper to repeat items for CSS infinite scroll
  getRepeator(times: number): number[] {
    return Array(times).fill(0);
  }
}
