import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { PHB_BACKGROUNDS } from '../data/backgrounds.data';

const BASE_URL = 'https://www.dnd5eapi.co/api';

@Injectable({ providedIn: 'root' })
export class DndApiService {
  constructor(private http: HttpClient) {}

  getRaces(): Observable<any> {
    return this.http.get(`${BASE_URL}/races`);
  }

  getRace(index: string): Observable<any> {
    return this.http.get(`${BASE_URL}/races/${index}`);
  }

  getClasses(): Observable<any> {
    return this.http.get(`${BASE_URL}/classes`);
  }

  getClass(index: string): Observable<any> {
    return this.http.get(`${BASE_URL}/classes/${index}`);
  }

  getSpells(params?: { name?: string; level?: number }): Observable<any> {
    const query: string[] = [];
    if (params?.name) query.push(`name=${encodeURIComponent(params.name)}`);
    if (params?.level !== undefined) query.push(`level=${params.level}`);
    const qs = query.length ? `?${query.join('&')}` : '';
    return this.http.get(`${BASE_URL}/spells${qs}`);
  }

  getSpell(index: string): Observable<any> {
    return this.http.get(`${BASE_URL}/spells/${index}`);
  }

  getClassSpells(classIndex: string): Observable<any> {
    return this.http.get(`${BASE_URL}/classes/${classIndex}/spells`);
  }

  getBackgrounds(): Observable<any> {
    return of({ count: PHB_BACKGROUNDS.length, results: PHB_BACKGROUNDS });
  }

  getBackground(index: string): Observable<any> {
    return of(PHB_BACKGROUNDS.find(b => b.index === index) ?? null);
  }
}
