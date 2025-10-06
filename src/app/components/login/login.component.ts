import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
    username = '';
    password = '';
    submitted = false; 

    @Output() loginSuccess = new EventEmitter<string>(); 

    login() {
        this.submitted = true;
        
        if (this.username.trim() && this.password.trim()) {
            // Emite el evento al AppComponent
            this.loginSuccess.emit(this.username); 
        }
    }
}