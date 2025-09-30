import {Component, inject, input} from '@angular/core';
import {Article} from '../../../domain/model/article.entity';
import {MatSnackBar} from '@angular/material/snack-bar';
import {
  MatCard, MatCardActions, MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle,
  MatCardTitleGroup
} from '@angular/material/card';
import {MatButton, MatIconButton} from '@angular/material/button';
import {TranslatePipe} from '@ngx-translate/core';
import {MatIcon} from '@angular/material/icon';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-article-item',
  imports: [
    MatCard,
    MatCardImage,
    MatCardHeader,
    MatCardTitleGroup,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatButton,
    TranslatePipe,
    MatIconButton,
    MatIcon,
    DatePipe
  ],
  templateUrl: './article-item.html',
  styleUrl: './article-item.css'
})
export class ArticleItem {

  article = input.required<Article>();
  private snackBar = inject(MatSnackBar);

  async shareArticle() {
    const articleShareInfo = {
      title: this.article()?.title,
      url: this.article()?.url
    };
    if (navigator.share) {
      try {
        await navigator.share(articleShareInfo);
        this.snackBar.open('Article shared successfully.', 'Close', {duration: 3000});
      } catch (error) {
        this.snackBar.open('Error sharing the article', 'Close', {duration: 3000});
      }
    } else {
      try {
        if (articleShareInfo.url) {
          await navigator.clipboard.writeText(articleShareInfo.url);
          this.snackBar.open('Article URL copied to clipboard.', 'Close', {duration: 3000});
        }
      }
      catch (error) {
        this.snackBar.open('Error copied to clipboard', 'Close', {duration: 3000});
      }
    }
  }
}
