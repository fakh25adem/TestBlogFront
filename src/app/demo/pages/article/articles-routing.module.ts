import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArticlesComponent } from './listArticle/articles.component';
import { AddArticleComponent } from './add-article/add-article.component';
import { UpdateArticleComponent } from './update-article/update-article.component';

const routes: Routes = [
  {
    path: 'add', 
    component: AddArticleComponent
  },
  { 
    path: 'list', 
    component: ArticlesComponent 
  },
  { 
    path: 'update/:id', 
    component: UpdateArticleComponent 
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ArtilcesRoutingModule { }
