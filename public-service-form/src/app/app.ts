import {FormsModule} from '@angular/forms';
import {FieldHighlight} from './directives/field-highlight';
import { Component, signal } from '@angular/core';

@Component({
  imports: [FormsModule, FieldHighlight],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('public-service-form');
}
