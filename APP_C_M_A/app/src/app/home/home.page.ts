import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton, IonFooter, IonTabBar, IonTabButton, IonList, IonItem, IonLabel, IonInput } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonInput, IonLabel, IonItem, IonList, IonTabButton, IonTabBar, IonFooter, IonButton, IonIcon, IonHeader, IonContent],
})
export class HomePage {
  constructor() {}
}
