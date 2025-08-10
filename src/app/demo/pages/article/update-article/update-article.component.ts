import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService } from 'src/app/services/article.service';

@Component({
  selector: 'app-update-article',
  standalone: false,
  templateUrl: './update-article.component.html',
  styleUrl: './update-article.component.scss'
})
export class UpdateArticleComponent {
  articleForm: FormGroup;
  articleId!: string;
  selectedFile: File | null = null;

  constructor(
    private route: ActivatedRoute,
    private articleService: ArticleService,
    private router: Router
  ) {
    this.articleForm = new FormGroup({
      titre: new FormControl('', Validators.required),
      contenu: new FormControl('', Validators.required),
      etiquettes: new FormControl(''),
      image: new FormControl(null),
    });
  }

  ngOnInit(): void {
    this.articleId = this.route.snapshot.paramMap.get('id')!;
    this.articleService.getOne(this.articleId).subscribe((article: any) => {
      console.log('article',article)
      this.articleForm.patchValue({
        titre: article.data.titre,
        contenu: article.data.contenu,
        etiquettes: article.data.etiquettes.join(','),
      });
    });
  }



  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    // const formData = new FormData();
    // formData.append('titre', this.articleForm);
    // formData.append('contenu', this.articleForm.get('contenu')?.value);
    // formData.append('etiquettes', JSON.stringify(this.articleForm.get('etiquettes')?.value.split(',').map((e: string) => e.trim())));

    // if (this.selectedFile) {
    //   formData.append('image', this.selectedFile);
    // }
    // console.log("formData0",formData)
    const etiquettesArray = this.articleForm.value.etiquettes
      ? this.articleForm.value.etiquettes.split(',').map((e: string) => e.trim())
      : [];
      this.articleForm.value.etiquettes=etiquettesArray
      console.log("this.articleForm",this.articleForm.value)

    this.articleService.update(this.articleId, this.articleForm.value).subscribe(
      (res) => {
        alert('✅ Article mis à jour avec succès');
        this.router.navigate(['/article/list']);
      },
      (err) => {
        console.error('Erreur lors de la mise à jour :', err);
        alert('❌ Échec de la mise à jour de l’article. Veuillez réessayer.');

      });
  }
}
