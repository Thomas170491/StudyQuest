import { Component, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { IonRouterOutlet } from '@ionic/angular/standalone';
import { UpdatesNotificationComponent } from './components/update-notification/update-notification.component';


@Component({
    selector: 'app-root',
    imports: [IonRouterOutlet, UpdatesNotificationComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent {
  title = 'StudyQuest';
 


}
