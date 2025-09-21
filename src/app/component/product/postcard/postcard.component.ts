import { Component, Input, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/model/product';
import { ProductserviceService } from 'src/app/service/productservice.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-postcard',
  templateUrl: './postcard.component.html',
  styleUrls: ['./postcard.component.scss']
})
export class PostcardComponent implements OnInit {
  @Input() postObj!:Iproduct
  constructor(
     private _productService:ProductserviceService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onRemove(id:string){
    let getConfirm=confirm("are you sure you want to remove this product")
     if(getConfirm){
       this._productService.removeTodo(id)
     } 
     this._snackbar.openSnackbar(`This ${this.postObj.productName} product removed succesfully.`)

  }

}
