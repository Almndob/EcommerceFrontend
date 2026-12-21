import { Component, inject } from '@angular/core';
import { ICategory } from '../../models/icategory';
import { IProduct } from '../../models/iproduct';
import { CategoryService } from '../../services/category-service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  private categoryService = inject(CategoryService);

  products: IProduct[] = [
    { id: 1, name: 'Laptop', discription: 'High-performance laptop.', price: 899.99, isActive: true, categoryID: 1 },
    { id: 2, name: 'Running Shoes', discription: 'Comfortable running shoes.', price: 74.99, isActive: true, categoryID: 2 },
    { id: 3, name: 'Wireless Headphones', discription: 'Premium wireless headphones.', price: 59.99, isActive: true, categoryID: 3 },
    { id: 4, name: 'Modern Sofa', discription: 'Elegant and comfortable sofa.', price: 499.99, isActive: true, categoryID: 4 }
  ];

  get activeCategories(): ICategory[] {
    return this.categoryService.getActiveCategories();
  }

  getCategoryName(categoryId: number): string {
    return this.categoryService.getCategories()
      .find(category => category.id === categoryId)?.name ?? 'Unknown';
  }
}