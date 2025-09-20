import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipass } from 'src/app/model/pass';
import { PassengerServiceService } from 'src/app/service/passenger-service.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-passengercard',
  templateUrl: './passengercard.component.html',
  styleUrls: ['./passengercard.component.scss']
})
export class PassengercardComponent implements OnInit {
   @Input() passObj!:Ipass
   @Output() emitremoveFlag:EventEmitter<boolean>=new EventEmitter<boolean>()
   isIneditMode:boolean=false;
  constructor(
    private _passService:PassengerServiceService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {

  }

  onUpdate(fn:HTMLInputElement){
      let updateName=fn.value;
      console.log(updateName);
      this._passService.updatePassdetails({
        ...this.passObj,
        fullName:updateName
        })
        this._snackbar.openSnackbar(`This passenger ${this.passObj.fullName} updated suceesfully.`)
  }

  onRemove(passObj:Ipass){

    let getConfirm=confirm("are you sure you want remove?")
      
     if(getConfirm){
      this._passService.removePass(passObj)
      this._snackbar.openSnackbar(`This passenger ${passObj.fullName} removed succesfully.`)
         this.emitremoveFlag.emit(true)
    
     }
   
  }

}
