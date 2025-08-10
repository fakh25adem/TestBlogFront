import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SocketCommentaireComponent } from './socket-commentaire/socket-commentaire.component';

const routes: Routes = [
  {
    path: 'add/:id', 
    component: SocketCommentaireComponent
  },
 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CommentaireRoutingModule { }
