import { Component } from '@angular/core';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  constructor(readonly preferences: PreferencesService) {}
}
