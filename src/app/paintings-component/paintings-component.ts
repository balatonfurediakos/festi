import { Component, inject, signal } from '@angular/core';
import { PaintingsService } from '../shared/paintings-service';

@Component({
  imports: [],
  selector: 'app-paintings-component',
  styleUrl: './paintings-component.css',
  templateUrl: './paintings-component.html',
})
export class PaintingsComponent {
  paintingsService = inject(PaintingsService)
  paintingsList = signal<any[]>([])

  ngOnInit(){
    this.getPaintings()
  }

  getPaintings(){
    this.paintingsService.getAll().subscribe({
      next:(res:any) =>{
        this.paintingsList.set(res.data)
      },
      error:(error)=>{
        console.error('Hiba az api lekérésnél')
        console.error(error)
      }
    })
  }

}
