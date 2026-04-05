import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FieldConfig } from '../../../core/models/user';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button';
import { UserService } from '../../../core/services/user';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatCheckboxModule, UiButtonComponent],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.scss']
})
export class UserFormComponent implements OnInit {
  
  private readonly destroyRef = inject(DestroyRef);
  private readonly usernamePattern = /^[A-Za-z0-9._-]+$/;
  private readonly emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  private readonly passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  dynamicForm!: FormGroup;
  userId: string | null = null;
  submitted = false;

  formConfig: FieldConfig[] = [
    { name: 'username', label: 'Username', type: 'text', validators: [Validators.required, Validators.maxLength(20), Validators.pattern(this.usernamePattern)], maxLength: 20 },
    { name: 'name', label: 'Name', type: 'text', validators: [Validators.required, Validators.maxLength(20)], maxLength: 20 },
    { name: 'surnames', label: 'Surnames', type: 'text', validators: [Validators.required, Validators.maxLength(40)], maxLength: 40 },
    { name: 'email', label: 'Email', type: 'email', validators: [Validators.required, Validators.email, Validators.pattern(this.emailPattern), Validators.maxLength(50)], maxLength: 50 },
    { name: 'password', label: 'Password', type: 'password', validators: [Validators.required, Validators.pattern(this.passwordPattern)] },
    { name: 'age', label: 'Age', type: 'number', validators: [Validators.required, Validators.min(18)] },
    { name: 'active', label: 'Active', type: 'checkbox', validators: [] }
  ];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.userService.getUserById(this.userId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(user => {
          this.dynamicForm.patchValue(user);
        });
    }
  }

  initForm(): void {
    const group: any = {};
    this.formConfig.forEach(field => {
      group[field.name] = ['', field.validators];
    });
    this.dynamicForm = this.fb.group(group);
  }

  onSubmit(): void {
    this.submitted = true;
    this.dynamicForm.markAllAsTouched();

    if (this.dynamicForm.invalid) {
      return;
    }

    if (this.userId) {
      this.userService.updateUser(this.userId, this.dynamicForm.value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.router.navigate(['/users']);
        });
    } else {
      this.userService.createUser(this.dynamicForm.value)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.router.navigate(['/users']);
        });
    }
  }

  hasError(fieldName: string): boolean {
    const control = this.dynamicForm.get(fieldName);
    return this.submitted && !!control && control.invalid;
  }

  getErrorMessage(field: FieldConfig): string {
    const control = this.dynamicForm.get(field.name);
    const errors = control?.errors;

    if (!errors) {
      return '';
    }

    if (errors['required']) {
      return `${field.label} is required.`;
    }

    if (errors['maxlength']) {
      return `${field.label} cannot exceed ${errors['maxlength'].requiredLength} characters.`;
    }

    if (errors['pattern'] && field.name === 'username') {
      return 'Username can only contain letters, numbers, dots, hyphens and underscores, without spaces.';
    }

    if (errors['email'] || (errors['pattern'] && field.name === 'email')) {
      return 'Email must be a valid email address with at least the format example@example.com.';
    }

    if (errors['pattern'] && field.name === 'password') {
      return 'Password must have at least 8 characters, one capital letter, one number and one symbol.';
    }

    if (errors['min'] && field.name === 'age') {
      return 'Age must be at least 18.';
    }

    return `${field.label} is invalid.`;
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}