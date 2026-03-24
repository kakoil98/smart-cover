import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { InsuranceLead } from '@smart-cover-1/shared-ui';

@Injectable({ providedIn: 'root' })
export class LeadService {
  private http = inject(HttpClient);
  private readonly apiUrl = '/api/leads';

  submitLead(lead: Omit<InsuranceLead, 'id' | 'status' | 'createdAt'>): Observable<InsuranceLead> {
    return this.http.post<InsuranceLead>(this.apiUrl, lead).pipe(
      catchError(err => throwError(() => err))
    );
  }

  getAllLeads(): Observable<InsuranceLead[]> {
    return this.http.get<InsuranceLead[]>(this.apiUrl).pipe(
      catchError(err => throwError(() => err))
    );
  }
}
