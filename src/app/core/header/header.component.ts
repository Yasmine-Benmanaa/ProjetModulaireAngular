import { Component } from '@angular/core';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(readonly preferences: PreferencesService) {}
}
