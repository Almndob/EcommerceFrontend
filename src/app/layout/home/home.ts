import { Component } from '@angular/core';
import { ICategory } from '../../models/icategory';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  categories:ICategory[] = [];
  constructor(){
    this.categories =[
      {id:1, name :'Electronics',isActive:false},
      {id:2, name :'Fashion',isActive:false},
      {id:3, name :'Accessories', isActive : false},
      {id:4, name :'Home & Living', isActive : false},
    ];
  }

  // getter for filtering only Active Categories
  get activeCategories() : ICategory[]{
    return this.categories.filter(category => category.isActive);
  }
}
