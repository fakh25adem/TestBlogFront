import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ArticleService } from 'src/app/services/article.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-article',
  templateUrl: './add-article.component.html',
  standalone: false,

})
export class AddArticleComponent {

  articleForm = new FormGroup({
    titre: new FormControl('', [Validators.required]),
    contenu: new FormControl('', [Validators.required]),
    image: new FormControl(null),
    etiquettes: new FormControl(''),
  });

  constructor(private articleService: ArticleService, private router: Router) { }
  previewUrl: string | ArrayBuffer | null = null;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      console.log("file", file)
      this.articleForm.patchValue({
        image: file,
      });
      this.articleForm.get('image')?.updateValueAndValidity();

      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }
  onSubmit() {
    if (this.articleForm.invalid) return;
    const formData = new FormData();
    formData.append('titre', this.articleForm.value.titre);
    formData.append('contenu', this.articleForm.value.contenu);
    const etiquettesArray = this.articleForm.value.etiquettes
      ? this.articleForm.value.etiquettes.split(',').map((e: string) => e.trim())
      : [];

    formData.append('etiquettes', JSON.stringify(etiquettesArray));
    formData.append('image',  this.articleForm.value.image);
    
    this.articleService.create(formData).subscribe(
      (res) => {
        if (res.status == 'Created') {
          const confirmed = window.confirm("✅ Article créé avec succès ! Voulez-vous voir la liste des articles ?");
          if (confirmed) {
            this.router.navigate(['/article/list']);
          } else {
            this.articleForm.reset();
          }
        }
      },
      (err) => {
        alert("❌ Une erreur est survenue lors de l'ajout de l'article.");
        console.error(err);

      });
  }

}
