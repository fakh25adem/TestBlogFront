import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ArticlesComponent } from './listArticle/articles.component';
import { ReactiveFormsModule } from '@angular/forms'; 
import { ArtilcesRoutingModule } from './articles-routing.module';
import { AddArticleComponent } from './add-article/add-article.component';
import { UpdateArticleComponent } from './update-article/update-article.component';


@NgModule({
  declarations: [
    ArticlesComponent,AddArticleComponent,UpdateArticleComponent
  ],
  imports: [
    CommonModule,
    ArtilcesRoutingModule,
    ReactiveFormsModule 
  ]
})
export class ArticleModule { }
