import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonSpinner } from '@ionic/angular/standalone';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.page.html',
  styleUrls: ['./characters.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, 
    IonMenuButton, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, 
    IonCardSubtitle, IonCardTitle, IonCardContent, IonSpinner
  ]
})
export class CharactersPage implements OnInit {
  characters: any[] = [];
  isLoading: boolean = true;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.fetchData();
  }

  fetchData() {
    this.apiService.getCharacters().subscribe({
      next: (res) => {
        this.characters = res.results;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al consumir la API', err);
        this.isLoading = false;
      }
    });
  }
}
