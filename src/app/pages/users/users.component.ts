// users.component.ts
import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  isLoading = true;

  constructor(private http: HttpClient, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.http.get<any[]>('https://localhost:7031/api/auth/users')
    
      .subscribe({
        next: (data) => {
          this.users = data;
          this.isLoading = false;
        },
        
        error: (err) => {
          console.error('Error loading users:', err);
          this.isLoading = false;
        }
      });
  }

  deleteUser(id: string): void {
  if (!id) {
    console.error('ID de usuario no proporcionado');
    return;
  }

  const dialogRef = this.dialog.open(ConfirmDialogComponent, {
    data: { 
      title: 'Confirmar', 
      message: '¿Estás seguro de eliminar este usuario?' 
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      // Obtener el token del almacenamiento local
      const token = localStorage.getItem('token');
      
      if (!token) {
        console.error('No se encontró el token de autenticación');
        return;
      }

      // Configurar cabeceras con el token
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`
      });

      this.http.delete(
        `https://localhost:7031/api/auth/delete/${id}`,
        { headers }
      ).subscribe({
        next: () => {
          this.loadUsers();
        Swal.fire({
          title: 'Éxito',
          text: 'Usuario eliminado correctamente',
          icon: 'success',
          confirmButtonText: 'OK'
        });
        },
        error: (err) => {
          console.error('Error deleting user:', err);
        Swal.fire({
          title: 'Error',
          text: 'No se pudo eliminar el usuario',
          icon: 'error',
          confirmButtonText: 'OK'
        }); 
        }
      });
    }
  });
}
}