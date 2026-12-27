import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class PaintingsService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/paintings'
    
    getAll(){
        return this.http.get(this.url)
    }
}
