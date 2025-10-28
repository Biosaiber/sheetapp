import { Component, Input, AfterViewInit, ElementRef } from '@angular/core';
import Prism from 'prismjs';    
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';

@Component({
  selector: 'app-code-block',
  templateUrl: './code-block.html',
  styleUrls: ['./code-block.css']
})
export class CodeBlockComponent implements AfterViewInit {
  @Input() code = '';         // sem sa posiela text kódu
  @Input() language = 'markup'; // napr. 'markup', 'typescript', 'css'

  copied = false;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    Prism.highlightAllUnder(this.el.nativeElement);
  }

  copyCode() {
    navigator.clipboard.writeText(this.code);
    this.copied = true;
    setTimeout(() => (this.copied = false), 1500);
  }
}
