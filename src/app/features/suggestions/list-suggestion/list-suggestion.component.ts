import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';


@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {
    searchText: string = '';
  favorites: Suggestion[] = [];

  constructor(private cdr: ChangeDetectorRef, private router: Router) {}

          suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];


   incrementLikes(suggestion: Suggestion) {
    console.log("CLICKED");
    suggestion.nbLikes++;
    this.cdr.detectChanges();
     }




  addToFavorites(suggestion: Suggestion): void {
    if (!this.favorites.includes(suggestion)) {
      this.favorites.push(suggestion);
    }
  }


  getFilteredSuggestions(): Suggestion[] {
    if (!this.searchText.trim()) {
      return this.suggestions;
    }
    
    const search = this.searchText.toLowerCase();
    return this.suggestions.filter(suggestion =>
      suggestion.title.toLowerCase().includes(search) ||
      suggestion.category.toLowerCase().includes(search)
    );
  } 
  
  
  getStatusClass(status: string): string {
    switch (status) {
      case 'acceptee':
        return 'status-accepted';
      case 'refusee':
        return 'status-rejected';
      case 'en_attente':
        return 'status-pending';
      default:
        return '';
    }
  }

  getBadgeClass(status: string): string {
    switch (status) {
      case 'acceptee':
        return 'bg-success';
      case 'refusee':
        return 'bg-danger';
      case 'en_attente':
        return 'bg-warning';
      default:
        return 'bg-secondary';
    }
  }


    getStatusLabel(status: string): string {
    switch (status) {
      case 'acceptee':
        return 'Acceptée';
      case 'refusee':
        return 'Refusée';
      case 'en_attente':
        return 'En attente';
      default:
        return status;
    }
  }

  viewDetails(id: number): void {
    this.router.navigate(['/suggestions', id]);
  }
  


}
