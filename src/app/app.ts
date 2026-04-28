import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgIf} from "@angular/common"

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculator');
  text:string = "";

  takeInput(inp:string){
    this.text = this.text +inp;
  }

  clearText(){
    this.text = "";
  }

  evaluatetext(){
    if(this.text != ""){
      this.text = eval(this.text);
    }
  }
}
