import { Component } from '@angular/core';
import { PreferencesService } from './core/preferences.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ProjetModulaire';

  constructor(readonly preferences: PreferencesService) {}
}
