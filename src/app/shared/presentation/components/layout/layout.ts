import {Component, inject, OnInit} from '@angular/core';
import {Footer} from '../footer/footer';
import {NewsStore} from '../../../../news/application/news.store';
import {SourceList} from '../../../../news/presentation/components/source-list/source-list';
import {LanguageSwitcher} from '../language-switcher/language-switcher';
import {Source} from '../../../../news/domain/model/source.entity';
import {MatSidenav, MatSidenavContainer, MatSidenavContent} from '@angular/material/sidenav';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {ArticleList} from '../../../../news/presentation/components/article-list/article-list';

@Component({
  selector: 'app-layout',
  imports: [
    Footer,
    SourceList,
    LanguageSwitcher,
    MatSidenavContainer,
    MatSidenav,
    MatToolbar,
    MatSidenavContent,
    MatIconButton,
    MatIcon,
    ArticleList
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout implements OnInit {

  protected store = inject(NewsStore);
  protected readonly sources = this.store.sources;
  protected readonly articles = this.store.currentSourceArticles;

  ngOnInit() : void {
    // Initialization logic can be added here if needed
    this.store.loadSources();
    this.store.loadArticlesForCurrentSource();
  }

  updateArticlesBySource(source: Source) : void {
    this.store.currentSource = source;
    this.store.loadArticlesForCurrentSource();
  }
}
