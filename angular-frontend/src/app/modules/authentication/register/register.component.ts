import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
//import { AuthService } from '../../services/auth.service';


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
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    // private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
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
      this.isLoading = true;
      const { name, email, phone, password } = this.registerForm.value; // No se envia confirmPassword al backend

      console.log('Intentando registrar usuario:', { name, email, phone, password });

      // --- Testing ---
      // Aquí usariamos AuthService.register(name, email, phone, password).subscribe(...)
      setTimeout(() => {
        this.isLoading = false;
        // Simular éxito o fallo del registro
        if (email.includes('@')) { 
          console.log('Simulación: Registro exitoso!');
          this.router.navigate(['/login']); // Redirigir al login después del registro
        } else {
          console.log('Simulación: Fallo en el registro.');// Simulación de fallo
          this.errorMessage = 'El registro falló. Inténtalo de nuevo.';
        }
      }, 2000);

    } else {
      this.registerForm.markAllAsTouched(); // Marcar todos los campos para mostrar errores
      this.errorMessage = 'Por favor, corrige los errores en el formulario.';
      console.log('Formulario de registro inválido.');
    }
  }

  // Getters de acceso a los controles
  get name() { return this.registerForm.get('name'); }
  get email() { return this.registerForm.get('email'); }
  get phone() { return this.registerForm.get('phone'); }
  get password() { return this.registerForm.get('password'); }
  get confirmPassword() { return this.registerForm.get('confirmPassword'); }
}