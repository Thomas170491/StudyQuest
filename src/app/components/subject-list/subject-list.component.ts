import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import {  Subject } from '../../interfaces';
import { SubjectListService } from '../../services/subject-list/subject-list.service';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { ChapterListComponent } from '../chapter-list/chapter-list.component';;
import { Router } from '@angular/router';
import { FilterSubjectsByChapterPipe } from '../../pipes/FilterByChapter/filter-by-chapter-pipe.pipe';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonIcon, IonItem, IonList, IonSpinner, IonTitle, IonToolbar } from '@ionic/angular/standalone';

const UIElements = [
  IonContent,
  IonList,
  IonItem,
  IonButton,
  IonSpinner,
  IonCard,
  IonCardContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
]
@Component({
    selector: 'app-subject-list',
    imports: [AsyncPipe, JsonPipe, ChapterListComponent, FilterSubjectsByChapterPipe, ...UIElements],
    templateUrl: './subject-list.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./subject-list.component.scss'] // Fixed typo from `styleUrl` to `styleUrls`
})
export class SubjectListComponent {
  subjects$: Observable<Subject[]>;
  
  selectedChapterId: string = '';

  constructor(
    private readonly _service: SubjectListService,
 
    private router: Router
  ) {
    this.subjects$ = this._service.getSubjects(); 


  }
  @Input() chapterId!: string;
  @Output() SubjectSelected: EventEmitter<string> = new EventEmitter<string>(); 


  onSubjectSelect(id: string): void {
    console.log(id);
    this.SubjectSelected.emit(id);

  }
}
