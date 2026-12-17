import { Component, ChangeDetectionStrategy } from '@angular/core';
 import { Router } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular/standalone';

const UIElements = [
  IonContent,
  IonButton
]

@Component({
    selector: 'app-home',
    imports: [...UIElements],
    templateUrl: './home.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './home.component.scss'
})
export class HomePageComponent {
  title = 'StudyQuest';
 constructor(private router : Router){

 }
   
   redirectToLogin = () => {
      this.router.navigate(['/login']);
  }

  
  
}
