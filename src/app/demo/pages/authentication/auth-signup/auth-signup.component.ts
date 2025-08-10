import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from './../../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-signup',
  standalone: false,
  templateUrl: './auth-signup.component.html',
  styleUrls: ['./auth-signup.component.scss']
})
export class AuthSignupComponent {

  constructor(private authService: AuthService,
    private router: Router,
    ) {

  }



  userForm = new FormGroup({
    nom: new FormControl('', [Validators.required]),
    prenom: new FormControl('', [Validators.required]),
    role: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  })

  onRegister() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched(); // Pour forcer l'affichage des erreurs
      return; 
    }
    console.log("user Form", this.userForm.value)
    this.authService.register(this.userForm.value).subscribe(
      (res) => {
        const confirmed = window.confirm("✅ Utilisateur ajouté avec succès ! Voulez-vous vous connecter maintenant ?");
        if (confirmed) {
          this.router.navigate(['/auth/signin']);
        }
      },
      (err) => {
        alert("❌ Une erreur est survenue lors de l'inscription.");
        console.error(err);
      }
    )
  }
}
