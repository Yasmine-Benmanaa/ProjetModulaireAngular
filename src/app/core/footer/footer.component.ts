import { Component } from '@angular/core';
import { PreferencesService } from '../preferences.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  constructor(readonly preferences: PreferencesService) {}
}
