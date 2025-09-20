import { Component, OnInit } from '@angular/core';
import { Ipass } from 'src/app/model/pass';
import { PassengerServiceService } from 'src/app/service/passenger-service.service';

@Component({
  selector: 'app-passengerdashboard',
  templateUrl: './passengerdashboard.component.html',
  styleUrls: ['./passengerdashboard.component.scss']
})
export class PassengerdashboardComponent implements OnInit {
    passengerArr:Ipass[]=[]
    checkInCount!:number;
  constructor(
    private _passService:PassengerServiceService
  ) { }

  ngOnInit(): void {
    this.passengerArr= this._passService.fetchData()
    this.getCheckInCount()
  }

  getCheckInCount() {
  let arr = this.passengerArr.filter(pass => pass.checkedIn);
  this.checkInCount = arr.length;
  
}

getRemove(flag:boolean){
 this.getCheckInCount()
}



}
