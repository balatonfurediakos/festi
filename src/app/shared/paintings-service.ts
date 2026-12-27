/*
* File: paintings-service.ts
* Author: Balatonfüredi Ákos
* Copyright: 2026, Balatonfüredi Ákos
* Group: Szoft II-E
* Date: 2026-12-27
* Github: https://github.com/balatonfurediakos
* Licenc: Kulker
*/
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class PaintingsService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/paintings'
    
    getAll(){
        return this.http.get(this.url)
    }

    create(painting:any){
        return this.http.post(this.url,painting)
    }
}
