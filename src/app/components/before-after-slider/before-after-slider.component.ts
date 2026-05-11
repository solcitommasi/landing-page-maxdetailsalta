import { Component, ElementRef, HostListener, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-before-after-slider',
  standalone: true,
  imports: [],
  templateUrl: './before-after-slider.component.html',
  styleUrls: ['./before-after-slider.component.css']
})
export class BeforeAfterSliderComponent implements AfterViewInit {
  @ViewChild('sliderWrapper') sliderWrapper!: ElementRef;
  
  isSliding = false;
  position = 50;

  ngAfterViewInit() {
    // Basic setup if needed
  }

  startSlide(e: MouseEvent | TouchEvent) {
    this.isSliding = true;
    if (e.cancelable) {
      e.preventDefault();
    }
  }

  @HostListener('window:mouseup')
  @HostListener('window:touchend')
  stopSlide() {
    this.isSliding = false;
  }

  @HostListener('window:mousemove', ['$event'])
  @HostListener('window:touchmove', ['$event'])
  updatePosition(e: MouseEvent | TouchEvent) {
    if (!this.isSliding) return;
    
    if (e.cancelable && e.type === 'touchmove') {
       e.preventDefault();
    }

    const wrapper = this.sliderWrapper.nativeElement as HTMLElement;
    const rect = wrapper.getBoundingClientRect();
    
    let clientX = 0;
    if (e instanceof MouseEvent) {
      clientX = e.clientX;
    } else if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
    }
    
    let newPos = ((clientX - rect.left) / rect.width) * 100;
    
    // Bounds
    if (newPos < 5) newPos = 5;
    if (newPos > 95) newPos = 95;
    
    this.position = newPos;
  }
}
