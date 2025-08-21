import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/*@Injectable({
  providedIn: 'root'
})
export class GeneralInfosServiceService {
  private readonly _httpClient = inject(HttpClient)

  getIncidents(): Observable<{ day: number }> {
    const headers = new HttpHeaders().set('Authorization', 'Bearer' + localStorage.getItem('access-token'));

    return this._httpClient.get<{ day: number }>('http://localhost:3000/incidents', { headers });
  }

  getPendingPayments(): Observable<{ pending: number }> {
    const headers = new HttpHeaders().set('Authorization', 'Bearer' + localStorage.getItem('access-token'));

    return this._httpClient.get<{ pending: number }>('http://localhost:3000/pending-payments', { headers });
  }

  getNewAccounts(): Observable<{ accounts: number }> {
    const headers = new HttpHeaders().set('Authorization', 'Bearer' + localStorage.getItem('access-token'));

    return this._httpClient.get<{ accounts: number }>('http://localhost:3000/new-accounts', { headers });
  }

  getActiveUsers(): Observable<{ users: number }> {
    const headers = new HttpHeaders().set('Authorization', 'Bearer' + localStorage.getItem('access-token'));

    return this._httpClient.get<{ users: number }>('http://localhost:3000/active-users', { headers });
  }


}*/


@Injectable({
  providedIn: 'root'
})
export class GeneralInfosServiceService {
  private readonly _httpClient = inject(HttpClient);

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('access-token') || '';
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  getIncidents(): Observable<{ day: number }> {
    return this._httpClient.get<{ day: number }>('http://localhost:3000/incidents', {
      headers: this.getHeaders()
    });
  }

  getPendingPayments(): Observable<{ pending: number }> {
    return this._httpClient.get<{ pending: number }>('http://localhost:3000/pending-payments', {
      headers: this.getHeaders()
    });
  }

  getNewAccounts(): Observable<{ accounts: number }> {
    return this._httpClient.get<{ accounts: number }>('http://localhost:3000/new-accounts', {
      headers: this.getHeaders()
    });
  }

  getActiveUsers(): Observable<{ users: number }> {
    return this._httpClient.get<{ users: number }>('http://localhost:3000/active-users', {
      headers: this.getHeaders()
    });
  }
}
