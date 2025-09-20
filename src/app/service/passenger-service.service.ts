import { Injectable } from '@angular/core';
import { Ipass } from '../model/pass';
import { passengerArr } from '../const/passenger';

@Injectable({
  providedIn: 'root'
})
export class PassengerServiceService {
  filter(arg0: (pass: any) => any) {
    throw new Error('Method not implemented.');
  }
    passengers : Array<Ipass> = passengerArr;
  constructor() { }

  fetchData(){
   return this.passengers
   
  }

  updatePassdetails(pass:Ipass){
    let getIndex=this.passengers.findIndex(passobj=>passobj.id===pass.id)
    this.passengers[getIndex]=pass
  }

  removePass(passObj:Ipass){
     let getIndex=this.passengers.findIndex(passobj=>passobj.id===passObj.id)
     this.passengers.splice(getIndex, 1)
  }
}
