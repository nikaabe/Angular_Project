import { Injectable } from '@angular/core';

interface Product {
  name: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root' // Makes it available app-wide
})
export class ProductService {
  private featuredProducts: Product[] = [
    {
      name: 'Mountain Beast',
      price: 2299,
      image: 'https://images.ctfassets.net/qp8eahdr9bo6/7hNEsXcYlwPkoCGYPyx58K/a2b8fc3ade6f40a6fac617c4261c8a5e/Ace_Two_Matte_Black.jpg'
    },
    {
      name: 'Urban Explorer',
      price: 1799,
      image: 'https://www.simplebikestore.eu/cdn/shop/files/Pebble_Grey-1_1500x_ca0aaf60-016f-4937-9d7d-de2bff24e21a.webp?v=1763641525&width=1214'
    },
    {
      name: 'Folding Commuter',
      price: 1199,
      image: 'https://images.ctfassets.net/qp8eahdr9bo6/4LsTHZ1urEm3kDN6XSEj92/2627fd3c91a01c1fce165283bb5f6f51/Ivy_Two_-_Dune.png'
    }
  ];

  getFeaturedProducts(): Product[] {
    return this.featuredProducts;
  }
}