import { Component, signal } from '@angular/core';
import { Tree } from './components/tree/tree';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Tree],
  template: `<app-tree [node]="'a'" [tree]="tree"></app-tree>`,
  styleUrl: './app.css'
})
export class App {
   tree: { [key: string]: string[] } = {
    a: ['b', 'c'],
    b: ['d', 'e'],
    c: ['f', 'g'],
    e: ['h', 'i'],
    f: ['j', 'k']
  };
}
