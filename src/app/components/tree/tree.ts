import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tree',
  imports: [],
  templateUrl: './tree.html',
  styleUrl: './tree.css'
})
export class Tree {
  @Input() node!: string;
  @Input() tree!: { [key: string]: string[] };

}
