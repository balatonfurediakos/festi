/*
* File: paintings-component.ts
* Author: Balatonfüredi Ákos
* Copyright: 2026, Balatonfüredi Ákos
* Group: Szoft II-E
* Date: 2026-12-27
* Github: https://github.com/balatonfurediakos
* Licenc: Kulker
*/

import { Component, inject, signal } from '@angular/core';
import { PaintingsService } from '../shared/paintings-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-paintings-component',
  styleUrl: './paintings-component.css',
  templateUrl: './paintings-component.html',
})
export class PaintingsComponent {
  paintingsService = inject(PaintingsService)
  paintingsList = signal<any[]>([])
  modalVisible = false
  builder = inject(FormBuilder)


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

  modalToggle(){
    this.modalVisible = !this.modalVisible
  }
  paintingsForm = this.builder.group({
    title: [''],
    artist: [''],
    creation_year: [''],
    medium: ['']
  })

save(){
  this.paintingsService.create(this.paintingsForm.value).subscribe({
    next:(res:any)=>{
      this.paintingsForm.reset()
      this.modalToggle()
        this.getPaintings()
    },
    error:(Error)=>{
      console.error('Nem sikerült létrehozni a festményt')
      console.error(Error)
    }
  })
}


}
