import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule } from '@angular/forms';
import { CommentaireRoutingModule } from './commentaire-routing.module';
import { SocketCommentaireComponent } from './socket-commentaire/socket-commentaire.component';


@NgModule({
  declarations: [
    SocketCommentaireComponent],
  imports: [
    CommonModule,
    CommentaireRoutingModule,
    ReactiveFormsModule
  ]
})
export class CommentaireModule { }
