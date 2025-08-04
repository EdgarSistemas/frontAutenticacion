// role-dialog.component.ts
import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-role-dialog',
  standalone: false,
  templateUrl: './role-dialog.component.html'
})
export class RoleDialogComponent {
  roleName = '';
  isLoading = false;
  errorMessage = '';

  constructor(
    public dialogRef: MatDialogRef<RoleDialogComponent>,
    private http: HttpClient
  ) {}

  createRole(): void {
    if (!this.roleName.trim()) {
      this.errorMessage = 'El nombre del rol es requerido';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.http.post('https://localhost:7031/api/roles', { roleName: this.roleName })
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Error al crear el rol';
        }
      });
  }
}