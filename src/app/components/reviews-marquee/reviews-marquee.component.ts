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
      name: 'José Mariano Vargas',
      text: 'Excelente trabajo de los chicos, muy buena atención, en un día y medio me entregaron el auto como nuevo.',
      stars: '★★★★★'
    },
    {
        name: 'Jorge Villena',
        text: 'Trabajo espectacular de tratamiento cerámico y PPF. Destaco la seriedad y honradez con las cosas del interior. Lo recomiendo.',
        stars: '★★★★★'
    },
    {
        name: 'Matias Galeano',
        text: 'Excelente experiencia. Hicimos trabajo de PPF y el resultado fue impecable. Atención cálida y profesional.',
        stars: '★★★★★'
    },
    {
        name: 'Agustina Belen Cabrera',
        text: 'Los chicos hicieron magia, le dieron vida al color. Precio calidad excelente. Súper recomendable.',
        stars: '★★★★★'
    },
    {
        name: 'Sebastian Diaz Villalba',
        text: 'Manejaron mi camioneta y quedó más nueva que un 0KM. Profesionales, cordiales y atentos. Súper recomendable, ni la piensen.',
        stars: '★★★★★'
    },
    {
        name: 'David Gual',
        text: 'Excelente servicio, muy atentos a todos los detalles y súper cordiales. Del trabajo final ni hablar... Un lujo realmente.',
        stars: '★★★★★'
    },
    {
        name: 'Linda Diaz Fernandez',
        text: 'Excelente atención y por sobre todo el trabajo es impecable! Están en todos los detalles! SÚPER RECOMENDABLE.',
        stars: '★★★★★'
    },
    {
        name: 'Maruu Estrella',
        text: 'Tremendo trabajo de pulido de ópticas! Recomendadísimo!!',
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
