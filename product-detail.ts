import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

interface Bike {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
  bike: Bike | undefined;

  // Dummy data – later replace with service/API
  private bikes: Bike[] = [
    {
      id: '1',
      name: 'Mountain Beast',
      price: 2299,
      image: 'https://images.ctfassets.net/qp8eahdr9bo6/7hNEsXcYlwPkoCGYPyx58K/a2b8fc3ade6f40a6fac617c4261c8a5e/Ace_Two_Matte_Black.jpg',
      description: 'Classic step-through design with powerful electric assist. Perfect for city commutes and style.'
    },
    {
      id: '2',
      name: 'Urban Explorer',
      price: 1799,
      image: 'https://www.simplebikestore.eu/cdn/shop/files/Pebble_Grey-1_1500x_ca0aaf60-016f-4937-9d7d-de2bff24e21a.webp?v=1763641525&width=1214',
      description: 'Step-over frame for a sporty ride. Lightweight and responsive.'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.bike = this.bikes.find(b => b.id === id);
  }
}