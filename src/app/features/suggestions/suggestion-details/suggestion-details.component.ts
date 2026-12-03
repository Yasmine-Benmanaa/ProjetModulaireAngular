import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion: Suggestion | null = null;
  id: number | null = null;

  // Sample data - in real app this would come from a service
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
      nbLikes: 5
    },
    {
      id: 5,
      title: 'Implémenter un système de feedback',
      description: 'Système permettant aux utilisateurs de donner des retours détaillés sur les services.',
      category: 'Qualité',
      date: new Date('2025-02-01'),
      status: 'acceptee',
      nbLikes: 8
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'));
      this.loadSuggestion();
    });
  }

  loadSuggestion(): void {
    if (this.id) {
      this.suggestion = this.suggestions.find(s => s.id === this.id) || null;
    }
  }

  goBack(): void {
    this.router.navigate(['/suggestions']);
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'acceptee': 'Acceptée',
      'refusee': 'Refusée',
      'en_attente': 'En attente'
    };
    return labels[status] || status;
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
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

  incrementLikes(): void {
    if (this.suggestion) {
      this.suggestion.nbLikes++;
    }
  }
}
