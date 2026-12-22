
import { Injectable } from '@angular/core';
import { IProduct } from '../models/iproduct';

@Injectable({
  providedIn: 'root'
})

export class ProductService {
    products: IProduct[] = [
    { id: 1, name: 'Laptop', discription: 'High-performance laptop.', quantity:15, price: 899.99, isActive: true, categoryID: 1 },
    { id: 2, name: 'Running Shoes', discription: 'Comfortable running shoes.',quantity:20, price: 74.99, isActive: true, categoryID: 2 },
    { id: 3, name: 'Wireless Headphones', discription: 'Premium wireless headphones.',quantity: 12, price: 59.99, isActive: true, categoryID: 3 },
    { id: 4, name: 'Modern Sofa', discription: 'Elegant and comfortable sofa.',quantity:6, price: 499.99, isActive: true, categoryID: 4 }
  ];

  getProducts(): IProduct[]{
    return this.products;
  }
  getActiveProducts(): IProduct[]{
    return this.products.filter(product => product.isActive );
  }

  getProductByCategory(categoryId: number): IProduct[]{
    return this.products.filter(product => product.categoryID === categoryId);
  }
}
