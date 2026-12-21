import { Component, inject } from '@angular/core';
import { ICategory } from '../../models/icategory';
import { CategoryService } from '../../services/category-service';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {

  private categoryService = inject(CategoryService);

  get activeCategories(): ICategory[] {
    return this.categoryService.getActiveCategories();
  }
}