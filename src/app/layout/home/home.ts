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
      {id:1, name :'Electronics',isActive:true},
      {id:2, name :'Fashion',isActive:true},
      {id:3, name :'Accessories', isActive : true},
      {id:4, name :'Home & Living', isActive : true},
    ];
  }

  // getter for filtering only Active Categories
  get activeCategories() : ICategory[]{
    return this.categories.filter(category => category.isActive);
  }
}
