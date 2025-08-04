// register.component.ts
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerData = {
    fullName: '',
    email: '',
    password: '',
    rol: 'cliente' // Valor por defecto
  };

  roles = ['cliente', 'admin']; // Ajusta según tus roles
  isLoading = false;
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
  this.isLoading = true;
  this.errorMessage = '';

  this.http.post<any>('https://localhost:7031/api/auth/register', this.registerData)
    .subscribe({
      next: (response) => {
        // Registro exitoso
        console.log('Registro exitoso:', response);
        
        // Muestra mensaje de éxito
        const successMessage = response.message || 'Registro exitoso';
        alert(successMessage);
      },
      error: (err) => {
        this.isLoading = false;
        
        // Manejo mejorado de errores
        if (err.error) {
          if (typeof err.error === 'object' && err.error.message) {
            this.errorMessage = err.error.message;
          } else if (typeof err.error === 'string') {
            this.errorMessage = err.error;
          } else {
            this.errorMessage = 'Error en el registro';
          }
        } else {
          this.errorMessage = 'Error de conexión con el servidor';
        }
        
        console.error('Error en registro:', err);
      }
    });
}
}