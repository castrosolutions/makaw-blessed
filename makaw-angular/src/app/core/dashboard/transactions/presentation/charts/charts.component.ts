import { Component, OnInit, Input } from '@angular/core';
import { Observable } from 'rxjs';
import { log } from 'util';

@Component({
  selector: 'makaw-charts',
  templateUrl: './charts.component.html',
})
export class ChartsComponent implements OnInit {
  public transactions;
  @Input() transaction$: Observable<any[]>;
  constructor() {}

  ngOnInit() {}
}
