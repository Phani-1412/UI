import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  Seller, Store, Product, Inventory, SellerOrderItem, Commission, ReturnRequest
} from '../models/model';

@Injectable({ providedIn: 'root' })
export class SellerService {

  constructor(private baseUrl: ApiService) {}

  myProfile(): Observable<Seller> {
    return this.baseUrl.get<Seller>('seller/my-profile');
  }

  registerSellerProfile(storeName: string): Observable<any> {
    return this.baseUrl.post<any>('seller', { storeName }, { responseType: 'text' });
  }

  getMyStores(): Observable<Store[]> {
    return this.baseUrl.get<Store[]>('sellerstore/my-stores');
  }

  createStore(categoryFocus: string): Observable<any> {
    return this.baseUrl.post<any>('sellerstore/create',
      { categoryFocus },
      { responseType: 'text' }
    );
  }

  updateStoreStatus(storeId: number, status: string): Observable<any> {
    return this.baseUrl.put<any>(`sellerstore/update-status/${storeId}`,
      { status },
      { responseType: 'text' }
    );
  }

  deleteStore(storeId: number): Observable<any> {
    return this.baseUrl.delete<any>(`sellerstore/delete/${storeId}`,
      { responseType: 'text' }
    );
  }

  getMyProducts(): Observable<Product[]> {
    return this.baseUrl.get<Product[]>('product/my-products');
  }

  createProduct(product: any): Observable<any> {
    return this.baseUrl.post<any>('product/create', product, { responseType: 'text' });
  }

  saveInventory(data: Inventory): Observable<any> {
    return this.baseUrl.post<any>('inventory', data, { responseType: 'text' });
  }

  getInventory(productId: number): Observable<Inventory> {
    return this.baseUrl.get<Inventory>(`inventory/${productId}`);
  }

  getSellerOrders(): Observable<SellerOrderItem[]> {
    return this.baseUrl.get<SellerOrderItem[]>('order/seller-orders');
  }

  updateOrderStatus(orderId: number, status: string): Observable<any> {
    return this.baseUrl.put<any>(`order/${orderId}`, { status }, { responseType: 'text' });
  }

  getRevenue(): Observable<{ revenue: number }> {
    return this.baseUrl.get<{ revenue: number }>('analytics/seller-revenue');
  }

  getCommission(): Observable<Commission> {
    return this.baseUrl.get<Commission>('commission');
  }

  getSellerReturns(): Observable<ReturnRequest[]> {
    return this.baseUrl.get<ReturnRequest[]>('return/seller-returns');
  }
}