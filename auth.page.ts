import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

// ✅ Import Ionic Standalone Components
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonText,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-auth',
  standalone: true,
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonText,
    IonIcon
  ]
})
export class AuthPage implements OnInit {
  isLogin = true;
  loginForm!: FormGroup;
  signupForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit() {
    // ✅ Login form
    this.loginForm = this.fb.group({
      email: ['test@example.com', [Validators.required, Validators.email]],
      password: ['123456', [Validators.required]]
    });

    // ✅ Signup form
    this.signupForm = this.fb.group({
      name: ['John Doe', Validators.required],
      email: ['new@example.com', [Validators.required, Validators.email]],
      password: ['123456', [Validators.required]],
      confirmPassword: ['123456', [Validators.required]]
    });
  }

  // ✅ Switch between Login and Signup modes
  toggleAuthMode() {
    this.isLogin = !this.isLogin;
  }

  // ✅ Handle login
  onLogin() {
    console.log('Login clicked', this.loginForm.value);
    this.router.navigateByUrl('/home'); // 🔹 Navigate to home after login
  }

  // ✅ Handle signup
  onSignup() {
    console.log('Signup clicked', this.signupForm.value);
    this.router.navigateByUrl('/home'); // 🔹 Navigate to home after signup
  }

  // ✅ Forgot password
  onForgotPassword() {
    alert('Password reset link sent!');
  }
}
