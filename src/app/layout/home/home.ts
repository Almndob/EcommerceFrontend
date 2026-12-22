import { Component, inject } from '@angular/core';
import { ICategory } from '../../models/icategory';
import { IProduct } from '../../models/iproduct';
import { CategoryService } from '../../services/category-service';
import { ProductService } from '../../services/product-service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  selectedCategoryID : number | null = null;
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);

  
 
  get activeCategories(): ICategory[] {
    return this.categoryService.getActiveCategories();
  }

  get filteredProducts() : IProduct[]{
    if(this.selectedCategoryID === null){
      return this.productService.getProducts();
    }

    return this.productService.getProductByCategory(
      this.selectedCategoryID
    );
  }

  getCategoryName(categoryId: number): string {
    return this.categoryService.getCategoryById(categoryId)?.name ?? 'Unknown';
  }

  // use Event Binding method 
 filterByCategory(categoryId : number) : void{
  this.selectedCategoryID = categoryId;
 }

 showAllProducts() :void{
  this.selectedCategoryID = null;
 }

}