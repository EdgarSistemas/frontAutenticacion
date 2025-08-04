// roles.component.ts
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { RoleDialogComponent } from '../role-dialog/role-dialog.component';
import { AssignRoleDialogComponent } from '../assign-role-dialog/assign-role-dialog.component';

@Component({
  selector: 'app-roles',
  standalone: false,
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.css']
})
export class RolesComponent implements OnInit {
  roles: any[] = [];
  isLoading = true;

  constructor(private http: HttpClient, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.isLoading = true;
    this.http.get<any[]>('https://localhost:7031/api/roles')
      .subscribe({
        next: (data) => {
          this.roles = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading roles:', err);
          this.isLoading = false;
        }
      });
  }

  openCreateRoleDialog(): void {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadRoles();
      }
    });
  }

  openAssignRoleDialog(): void {
    const dialogRef = this.dialog.open(AssignRoleDialogComponent, {
      width: '500px',
      data: { roles: this.roles }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadRoles();
      }
    });
  }

  deleteRole(roleId: string): void {
    if (confirm('¿Estás seguro de eliminar este rol?')) {
      this.http.delete(`https://localhost:7031/api/roles/${roleId}`)
        .subscribe({
          next: () => {
            this.loadRoles();
          },
          error: (err) => {
            console.error('Error deleting role:', err);
          }
        });
    }
  }
}