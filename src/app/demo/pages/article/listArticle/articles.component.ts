import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ArticleService } from 'src/app/services/article.service';

@Component({
  selector: 'app-articles',
  standalone: false,
  templateUrl: './articles.component.html',
  styleUrl: './articles.component.scss'
})
export class ArticlesComponent {
  articles: any[] = [];
  role = '';
  idUser = '';

  constructor(private articleService: ArticleService, private router: Router) { }

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const payload = JSON.parse(atob(token.split('.')[1]));
    this.role = payload.role;
    this.idUser = payload.id
    console.log("role", this.role)


    this.articleService.getAll().subscribe(res => {
      this.articles = res.data.map(article => {
        return {
          ...article,
          etiquettes: Array.isArray(article.etiquettes)
            ? article.etiquettes.join(",")
            : article.etiquettes
        };
      });
    });
  }
  updateArticle(id: any) {
    this.router.navigate(['/article/update', id]);
  }

  deleteArticle(id: any) {
    if (confirm("Voulez-vous vraiment supprimer cet article ?")) {
      this.articleService.delete(id).subscribe({
        next: () => {
          this.articles = this.articles.filter(a => a._id !== id);
          alert("Article supprimé !");
        },
        error: (err) => {
          console.error(err);
          alert("Erreur lors de la suppression !");
        }
      });
    }
  }
  goToComments(articleId: string) {
    this.router.navigate(['/commentaire/add', articleId]);
  }

}


