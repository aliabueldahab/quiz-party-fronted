import { Component, OnInit, OnDestroy } from '@angular/core';
import { RoomService } from 'src/app/core/services/room.service';

@Component({
  selector: 'app-play',
  templateUrl: './play.component.html',
  styleUrls: ['./play.component.scss'],
})
export class PlayComponent implements OnInit, OnDestroy {
  questions: any[] = [];
  currentQuestion: any;
  topic: string = '';
  currentIndex = 0;
  selectedAnswer: string | null = null; 
  timer: number = 5;
  countdownId: any;
  correctAnswer: string = '';
  constructor(private roomService: RoomService) {}

  ngOnInit() {
    const gameData = this.roomService.getQuestions();
    this.questions = gameData?.questions || [];
    this.topic = gameData?.topic || '';

    if (this.questions.length > 0) {
      this.startQuestion();
    }
  }

  startQuestion() {
    this.currentQuestion = this.questions[this.currentIndex];
    this.correctAnswer = this.currentQuestion.correct_answer;
    console.log(this.correctAnswer);
    
    this.selectedAnswer = null;
    this.timer = 10;   

    this.countdownId = setInterval(() => {
      this.timer--;
      if (this.timer <= 0) {
        clearInterval(this.countdownId);
        this.nextQuestion();
      }
    }, 1000);
  }
isCorrect(option: string): boolean {
    if (!option || !this.correctAnswer) {
      return false;
    }

    let correctOptionText = '';

    const correctIndex = Number(this.correctAnswer);
    if (!isNaN(correctIndex) && this.currentQuestion.options) {
      correctOptionText = this.currentQuestion.options[correctIndex];
    } 
    else if (this.correctAnswer.length === 1 && this.correctAnswer.match(/[a-d]/i)) {
      const charCode = this.correctAnswer.toLowerCase().charCodeAt(0);
      const index = charCode - 'a'.charCodeAt(0);
      if (this.currentQuestion.options && this.currentQuestion.options[index]) {
        correctOptionText = this.currentQuestion.options[index];
      }
    }
    else {
      correctOptionText = this.correctAnswer;
    }
    
    if (!correctOptionText) {
        return false;
    }
    return option.trim().toLowerCase() === correctOptionText.trim().toLowerCase();
  }
    
  selectAnswer(option: string) {
    if (!this.selectedAnswer) {
           console.log('الإجابة اللي اخترتها:', option);
      console.log('الإجابة الصح اللي جاية من السيرفر:', this.correctAnswer);
 clearInterval(this.countdownId);
      this.selectedAnswer = option;
      clearInterval(this.countdownId);
      setTimeout(() => this.nextQuestion(), 2000); 
    }
  }
  nextQuestion() {
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      this.startQuestion();
    } else {
      this.currentQuestion = null;
    }
  }


  ngOnDestroy() {
    if (this.countdownId) {
      clearInterval(this.countdownId);
    }
  }
}
