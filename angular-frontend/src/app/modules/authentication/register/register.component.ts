import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';


// Validador para confirmar los dos campos contraseña
function passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (!password || !confirmPassword) {
    return null; // No se puede validar si falta alguno de los dos campos contraseña
  }

  return password.value === confirmPassword.value ? null : { mismatch: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink // Enlace a /login
  ],
  templateUrl: './register.component.html',
  styleUrls: []
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) { 


  }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      mail: ['', [Validators.required, Validators.email]],
      phone: ['', [
         Validators.required, 
         Validators.pattern(/^\d{9}$/) // Números de 9 dígitos
      ]],
      password: ['', [Validators.required, Validators.minLength(6)]], // Mínimo 6 caracteres
      confirmPassword: ['', Validators.required]
    }, { validators: passwordMatchValidator }); // Se aplica el validador personalizado a nivel de FormGroup
  }

onSubmit(): void {
  this.errorMessage = null;

  if (this.registerForm.valid) {
    const { name, mail, phone, password } = this.registerForm.value;

    const payload = {
      name,
      mail,
      phone_number: phone,
      password
    };

    this.auth.register(payload).subscribe({
      next: () => {
        this.router.navigate(['/user-role']);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Ocurrió un error. Intenta de nuevo.';
      }
    });

  } else {
    this.registerForm.markAllAsTouched();
    this.errorMessage = 'Por favor, corrige los errores en el formulario.';
  }
}


  // Getters de acceso a los controles
  get name() { return this.registerForm.get('name'); }
  get mail() { return this.registerForm.get('mail'); }
  get phone() { return this.registerForm.get('phone'); }
  get password() { return this.registerForm.get('password'); }
  get confirmPassword() { return this.registerForm.get('confirmPassword'); }
}