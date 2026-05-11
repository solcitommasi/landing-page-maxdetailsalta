import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServicesGridComponent } from './components/services-grid/services-grid.component';
import { GalleryCarouselComponent } from './components/gallery-carousel/gallery-carousel.component';
import { ReviewsMarqueeComponent } from './components/reviews-marquee/reviews-marquee.component';
import { FooterComponent } from './components/footer/footer.component';
import { ProductsSectionComponent } from './components/products-section/products-section.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    NavbarComponent, 
    HeroComponent, 
    ServicesGridComponent, 
    GalleryCarouselComponent, 
    ReviewsMarqueeComponent, 
    ProductsSectionComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'autoestetica-angular';
  
  mouseX = 70;
  mouseY = 30;
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 300;
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.mouseX = (e.clientX / window.innerWidth) * 100;
    this.mouseY = (e.clientY / window.innerHeight) * 100;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
