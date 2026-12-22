import { Injectable } from '@angular/core';
import { ICategory } from '../models/icategory';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  categories: ICategory[] = [
    { id: 1, name: 'Electronics', isActive: true },
    { id: 2, name: 'Fashion', isActive: true },
    { id: 3, name: 'Accessories', isActive: true },
    { id: 4, name: 'Home & Living', isActive: true }
  ];

  getCategories(): ICategory[] {
    return this.categories;
  }

  getActiveCategories(): ICategory[] {
    return this.categories.filter(category => category.isActive);
  }
  getCategoryById(categoryId: number): ICategory | undefined{
    return this.categories.find(
      category => category.id === categoryId
    );
  }
}