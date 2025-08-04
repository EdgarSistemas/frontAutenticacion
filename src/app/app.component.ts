import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  isLoggedIn: boolean = false; 

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
 
    this.isLoggedIn = this.authService.isAuthenticated();
  
  }
}