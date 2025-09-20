import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-passengercount',
  templateUrl: './passengercount.component.html',
  styleUrls: ['./passengercount.component.scss']
})
export class PassengercountComponent implements OnInit {
  @Input() totalpassCount!:number
  @Input() checkInCount!:number
  constructor() { }

  ngOnInit(): void {
  }
  

}
