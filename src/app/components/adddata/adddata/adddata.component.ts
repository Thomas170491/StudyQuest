import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ExerciseService } from '../../../services/exercises/exercises.service';

@Component({
    selector: 'app-adddata',
    templateUrl: './adddata.component.html',
    styleUrls: ['./adddata.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AdddataComponent  implements OnInit {

  constructor(
    private readonly _exerciseService : ExerciseService
  ) { }
  exercises = [
    {
      "id": "1",
      "question": "Lequel de ces nombres est un nombre premier ?",
      "options": ["A. 21", "B. 37", "C. 50", "D. 60"],
      "correctAnswer": "B",
      "feedback": "37 est un nombre premier car il n'a que deux diviseurs : 1 et lui-même.",
      "subjectId": "VckMwbJvRpp8zvqhbzLh",
      "level": 2,
      "type": "multiple_choice"
    },

    {
      "id": "3",
      "question": "Lequel de ces nombres est un nombre premier ?",
      "options": ["A. 29", "B. 49", "C. 55", "D. 77"],
      "correctAnswer": "A",
      "feedback": "29 est un nombre premier car il n'a pas de diviseurs autres que 1 et 29.",
      "subjectId": "VckMwbJvRpp8zvqhbzLh",
      "level": 2,
      "type": "multiple_choice"
    },
    {
      "id": "4",
      "question": "Lequel de ces nombres est un nombre premier ?",
      "options": ["A. 44", "B. 51", "C. 53", "D. 63"],
      "correctAnswer": "C",
      "feedback": "53 est un nombre premier car il n'a que deux diviseurs : 1 et lui-même.",
      "subjectId": "VckMwbJvRpp8zvqhbzLh",
      "level": 2,
      "type": "multiple_choice"
    },
    
  ]

  ngOnInit() {
    this.exercises.forEach(exercise => {
      this._exerciseService.addExercise(exercise);
    });
    console.log('data added successfully !')
  }

}
