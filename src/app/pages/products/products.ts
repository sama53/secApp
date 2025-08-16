import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product';
import { CurrencyPipe } from '@angular/common';
@Component({
  selector: 'app-products',
  standalone: true, 
  templateUrl: './products.html',
  imports: [CurrencyPipe], 
  styleUrls: ['./products.css']
})
export class Products implements OnInit {
  products: any[] = [];

  constructor(private ProductService: ProductService) { }

  ngOnInit(): void {
    this.ProductService.getProducts().subscribe(data => {
      this.products = data;
    });
  }
}