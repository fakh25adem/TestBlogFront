import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ArticleService } from 'src/app/services/article.service';
import { CommentaireService } from 'src/app/services/commentaire.service';
import { io, Socket } from 'socket.io-client';

@Component({
  selector: 'app-socket-commentaire',
  templateUrl: './socket-commentaire.component.html',
  styleUrls: ['./socket-commentaire.component.scss'],
  standalone: false,

})
export class SocketCommentaireComponent {
  articleId!: string;
  article: any;
  commentaires: any[] = [];
  commentForm: FormGroup;
  socket!: Socket;

  constructor(
    private route: ActivatedRoute,
    private articleService: ArticleService,
    private commentaireService: CommentaireService,
  ) {
    this.commentForm = new FormGroup({
      text: new FormControl('', Validators.required),
    });
  }

  ngOnInit() {
    this.articleId = this.route.snapshot.params['id'];

    this.articleService.getOne(this.articleId).subscribe(data => {
      this.article = data.data;
    });

    this.commentaireService.getAllByArticle(this.articleId).subscribe(data => {
      console.log('data',data.commentaire)
      this.commentaires = data.commentaire;
    });

    this.socket = io('http://localhost:4700');
    this.socket.emit('join', this.articleId);
    this.socket.on('newComment', (comment: any) => {
      console.log('Nouveau commentaire reçu via socket:', comment);
      if (comment.article === this.articleId) {
        if (!this.commentaires) {
          this.commentaires = [];
        }
        this.commentaires.push(comment);
      }
    });
  }

  addComment() {
    if (this.commentForm.invalid) return;

    const payload = {
      text: this.commentForm.value.text,
      article: this.articleId,
    };

    this.commentaireService.create(payload).subscribe(res => {
      this.commentForm.reset();
      // Pas besoin d'émettre via socket ici, serveur s'en charge
    });
  }
}
