import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/model/product';
import { ProductserviceService } from 'src/app/service/productservice.service';

@Component({
  selector: 'app-postdashboard',
  templateUrl: './postdashboard.component.html',
  styleUrls: ['./postdashboard.component.scss']
})
export class PostdashboardComponent implements OnInit {
   productArr!:Array<Iproduct> 
  constructor(
     private _productService:ProductserviceService
  ) { }

  ngOnInit(): void {
    this.getData()
  }

  getData(){
    this.productArr=this._productService.fetchData()
    console.log(this.productArr)
  }

  // onAddProduct(productObj:Iproduct){
  //   this.productArr.push(productObj)
  // }

}
