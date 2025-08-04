import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module'; 
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoginComponent } from './pages/login/login.component';
import { ClienteComponent } from './pages/cliente/cliente.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { JwtModule } from '@auth0/angular-jwt';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { RegisterComponent } from './pages/register/register.component';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { RoleDialogComponent } from './pages/role-dialog/role-dialog.component';
import { ConfirmDialogComponent } from './pages/confirm-dialog/confirm-dialog.component';
import { RolesComponent } from './pages/roles/roles.component';
import { UsersComponent } from './pages/users/users.component';
import { AssignRoleDialogComponent } from './pages/assign-role-dialog/assign-role-dialog.component';
import { ProfileComponent } from './pages/profile/profile.component';


export function tokenGetter() {
  return localStorage.getItem('jwt');
}

@NgModule({
   declarations: [
    AppComponent,
    NavbarComponent,
    LoginComponent,
    HomeComponent,
    ClienteComponent,
    AdminComponent,
    FooterComponent,
    RegisterComponent,
    RoleDialogComponent,
    ConfirmDialogComponent,
    ProfileComponent,
    RolesComponent,
    UsersComponent,
    AssignRoleDialogComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    HttpClientModule,
    AppRoutingModule, 
    ReactiveFormsModule,
    FormsModule,
    JwtModule.forRoot({
      config: {
        tokenGetter,
        allowedDomains: ['localhost:7031'],
        disallowedRoutes: ['localhost:7031/api/auth/login']
      }
    })
  ],
  exports: [NavbarComponent, FooterComponent],
  bootstrap: [AppComponent]
})
export class AppModule {}

