import { validateVerticalPosition } from '@angular/cdk/overlay';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { Iproduct } from 'src/app/model/product';
import { ProductserviceService } from 'src/app/service/productservice.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  productForm!:FormGroup

 // @Output() emitObJ:EventEmitter<Iproduct>=new EventEmitter()
  constructor(private productservice : ProductserviceService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.createForm()
  }

  createForm(){
    this.productForm=new FormGroup({
      productName:new FormControl(null, [Validators.required]),
      productDetails:new FormControl(null, [Validators.required]),
      canReturn:new FormControl(null, [Validators.required]),
      pStatus:new FormControl(null, [Validators.required]),
      price :new FormControl(null, [Validators.required]),
      image :new FormControl(null, [Validators.required]),
      
    })
  }

  productAdd(){
   console.log( this.productForm.value);

   //if(this.productForm.valid){
     console.log(this.productForm.value);
     let productObj=this.productForm.value;
     console.log(productObj);
     this.productForm.reset()

     //this.emitObJ.emit(productObj)
      this.productservice.createTodo(productObj)
     this._snackbar.openSnackbar(`This ${productObj.productName} product added succefully.`)
      
     //}
   
   
  }



}
