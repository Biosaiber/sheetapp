import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CodeBlockComponent } from './code-block/code-block';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CodeBlockComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Sheetapp');
colorCode: string = '#ff6600';
}
