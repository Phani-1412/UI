import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  Seller, Category, Policy, Commission, Dispute, Order, ReturnRequest, Product, User
} from '../models/model';

@Injectable({ providedIn: 'root' })
export class AdminService {

  constructor(private baseUrl: ApiService) {}

  getAllSellers(): Observable<Seller[]> {
    return this.baseUrl.get<Seller[]>('seller');
  }

  approveSeller(sellerId: number): Observable<any> {
    return this.baseUrl.put<any>(`seller/approve/${sellerId}`, {}, { responseType: 'text' });
  }

  rejectSeller(sellerId: number, reason: string): Observable<any> {
    return this.baseUrl.put<any>(`seller/reject/${sellerId}`, { reason }, { responseType: 'text' });
  }

  getAllStores(): Observable<any[]> {
    return this.baseUrl.get<any[]>('sellerstore/all');
  }

  approveStore(storeId: number): Observable<any> {
    return this.baseUrl.put<any>(`sellerstore/approve/${storeId}`, {}, { responseType: 'text' });
  }

  rejectStore(storeId: number): Observable<any> {
    return this.baseUrl.put<any>(`sellerstore/reject/${storeId}`, {}, { responseType: 'text' });
  }

  getAllCustomers(): Observable<User[]> {
    return this.baseUrl.get<User[]>('admin/customers');
  }

  getAllLogisticsUsers(): Observable<User[]> {
    return this.baseUrl.get<User[]>('admin/logistics');
  }

  getAllProducts(): Observable<Product[]> {
    return this.baseUrl.get<Product[]>('product/all');
  }

  getAllCategories(): Observable<Category[]> {
    return this.baseUrl.get<Category[]>('category');
  }

  createCategory(name: string, parentCategoryID: number | null): Observable<any> {
    return this.baseUrl.post<any>('category',
      { name, parentCategoryID },
      { responseType: 'text' }
    );
  }

  getCommission(): Observable<Commission> {
    return this.baseUrl.get<Commission>('commission');
  }

  setCommission(percentage: number): Observable<any> {
    return this.baseUrl.post<any>('commission', { percentage });
  }

  getAllPolicies(): Observable<Policy[]> {
    return this.baseUrl.get<Policy[]>('policy');
  }

  createPolicy(title: string, content: string): Observable<any> {
    return this.baseUrl.post<any>('policy', { title, content });
  }

  updatePolicy(id: number, title: string, content: string): Observable<any> {
    return this.baseUrl.put<any>(`policy/${id}`, { title, content });
  }

  deletePolicy(id: number): Observable<any> {
    return this.baseUrl.delete<any>(`policy/${id}`);
  }

  getAllDisputes(): Observable<Dispute[]> {
    return this.baseUrl.get<Dispute[]>('dispute');
  }

  resolveDispute(disputeId: number, resolutionNote: string): Observable<any> {
    return this.baseUrl.put<any>(`dispute/resolve/${disputeId}`, { resolutionNote },
      { responseType: 'text' });
  }

  getAllReturns(): Observable<ReturnRequest[]> {
    return this.baseUrl.get<ReturnRequest[]>('return/all');
  }

  processReturn(returnId: number, approve: boolean): Observable<any> {
    return this.baseUrl.put<any>(`return/${returnId}`, { approve }, { responseType: 'text' });
  }

  getAllOrders(): Observable<Order[]> {
    return this.baseUrl.get<Order[]>('order/all');
  }

  getPlatformAnalytics(): Observable<any> {
    return this.baseUrl.get<any>('analytics/platform');
  }
}