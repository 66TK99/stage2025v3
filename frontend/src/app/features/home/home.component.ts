import { Component, type OnInit, inject } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterModule } from "@angular/router"
import { MatButtonModule } from "@angular/material/button"
import { MatCardModule } from "@angular/material/card"
import { ProductService } from "@core/services/product.service"
import type { Product, Category } from "@core/models/product.model"

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatCardModule],
  template: `
    <section class="hero">
      <h1>Welcome to Stage 2025</h1>
      <p>Discover our featured products</p>
      <button mat-raised-button color="primary" routerLink="/products">View Catalog</button>
    </section>

    <section class="categories" *ngIf="categories.length">
      <h2>Top Categories</h2>
      <div class="cat-grid">
        <a *ngFor="let c of categories" [routerLink]="['/products']" [queryParams]="{ category: c.name }" class="cat-card">
          <mat-card>{{ c.name }}</mat-card>
        </a>
      </div>
    </section>

    <section class="featured" *ngIf="featured.length">
      <h2>Featured Products</h2>
      <div class="feat-grid">
        <mat-card *ngFor="let p of featured" class="feat-card">
          <img mat-card-image [src]="p.imageUrls[0] || '/placeholder.svg'" [alt]="p.name" />
          <mat-card-title>{{ p.name }}</mat-card-title>
          <mat-card-subtitle>{{ p.displayedPrice | currency }}</mat-card-subtitle>
          <a mat-button [routerLink]="['/products', p.id]">Details</a>
        </mat-card>
      </div>
    </section>
  `,
  styles: [
    `
    .hero { text-align: center; padding: 40px 20px; }
    .cat-grid, .feat-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(200px,1fr)); gap: 16px; }
    a.cat-card { text-decoration: none }
    `,
  ],
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService)
  categories: Category[] = []
  featured: Product[] = []

  ngOnInit(): void {
    this.productService.getAllCategories().subscribe((cats) => (this.categories = cats))
    // featured via query param featured=true
    this.productService.getProductsFiltered({}).subscribe((all) => {
      this.featured = all.slice(0, 8)
    })
  }
}


