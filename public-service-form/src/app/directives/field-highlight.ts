import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appFieldHighlight]',
})
export class FieldHighlight {
  @Input('appFieldHighlight') isInvalid = false;

  constructor(
    private element: ElementRef<HTMLElement>,
    private renderer: Renderer2,
  ) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (this.isInvalid) {
      this.renderer.setStyle(
        this.element.nativeElement,
        'border-color',
        'red',
      );
    }
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.removeStyle(this.element.nativeElement, 'border-color');

    if (this.isInvalid) {
      this.renderer.setStyle(
        this.element.nativeElement,
        'border-right-color',
        'red',
      );
    } else {
      this.renderer.removeStyle(
        this.element.nativeElement,
        'border-right-color',
      );
    }
  }
}