import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categories: Category[] = [];
  newCategory: Category = { name: '' };

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  saveCategory(): void {
    this.categoryService.create(this.newCategory).subscribe({
      next: () => {
        this.loadData();
        this.newCategory = { name: '' };
      },
      error: (error) => {
        console.error('Error saving category:', error);
      }
    });
  }
}