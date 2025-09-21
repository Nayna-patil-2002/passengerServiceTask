import { Injectable } from '@angular/core';
import { Iproduct } from '../model/product';
import { productsArr } from '../const/product';

@Injectable({
  providedIn: 'root'
})
export class ProductserviceService {
  productArr:Array<Iproduct>=productsArr
  constructor(
   
  ) { }

  fetchData(){
    return this.productArr
  }

  createTodo(productObj:Iproduct){
    this.productArr.push(productObj)
  }

  removeTodo(id:string){
    let getIndex=this.productArr.findIndex(product=>product.pId===id)
    console.log(getIndex)
    this.productArr.splice(getIndex, 1)
  }
}
