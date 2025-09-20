import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _matsnackbar:MatSnackBar
  ) { }

    openSnackbar(msg:string){
      let matconfig:MatSnackBarConfig={
        duration:3000,
        verticalPosition:"top",
        horizontalPosition:"left"
      }
      this._matsnackbar.open(msg, "close", matconfig)
    }
}
