import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';
import { HttpClientModule } from '@angular/common/http';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: '/auth/signin',
        pathMatch: 'full'
      },
     
      {
        path: 'commentaire',
        loadChildren: () => import('./demo/pages/commentaire/commentaire.module').then((m) => m.CommentaireModule)
      },
      {
        path: 'article',
        loadChildren: () => import('./demo/pages/article/articles.module').then((m) => m.ArticleModule)
      },
       {
        path: 'user',
        loadChildren: () => import('./demo/pages/user/user.module').then((m) => m.UserModule)
      },
  
    ]
  },
  {
    path: '',
    component: GuestComponent,
    children: [
      {
        path: 'auth',
        loadChildren: () => import('./demo/pages/authentication/authentication.module').then((m) => m.AuthenticationModule)
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes),  
      MatSnackBarModule
    , HttpClientModule, 
    ReactiveFormsModule  
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
