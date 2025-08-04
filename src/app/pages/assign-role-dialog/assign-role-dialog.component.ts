// assign-role-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-assign-role-dialog',
  standalone: false,
  templateUrl: './assign-role-dialog.component.html'
})
export class AssignRoleDialogComponent {
  users: any[] = [];
  selectedUserId = '';
  selectedRoleId = '';
  isLoading = false;
  errorMessage = '';

  constructor(
    public dialogRef: MatDialogRef<AssignRoleDialogComponent>,
    private http: HttpClient,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  assignRole(): void {
    if (!this.selectedUserId || !this.selectedRoleId) {
      this.errorMessage = 'Debes seleccionar un usuario y un rol';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.http.post('http://tu-api.com/api/roles/assign', {
      userId: this.selectedUserId,
      roleId: this.selectedRoleId
    }).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error al asignar el rol';
      }
    });
  }
}