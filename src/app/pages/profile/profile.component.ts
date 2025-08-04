import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  userDetails: {
    email: string,
    fullName: string,
    rol: string  // Cambiado de 'roles' a 'rol' para coincidir con tu API
  } | null = null;
  
  isLoading = true;
  error = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUserDetails();
  }

  loadUserDetails(): void {
    this.userService.getUserDetails().subscribe({
      next: (data: any) => {
        console.log('Datos recibidos:', data); // Para depuración
        this.userDetails = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err); // Para depuración
        this.error = 'Error al cargar los datos del usuario';
        this.isLoading = false;
      }
    });
  }
}