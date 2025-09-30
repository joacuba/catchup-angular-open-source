import {inject, Injectable} from '@angular/core';
import {environment} from '../../../environments/environment';
import {LogoApi} from '../../shared/infrastructure/logo-api';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {Source} from '../domain/model/source.entity';
import {SourcesResponse} from './sources-response';
import {SourceAssembler} from './source-assembler';
import {Article} from '../domain/model/article.entity';
import {TopHeadlinesResponse} from './top-headlines-response';
import {ArticleAssembler} from './article-assembler';

@Injectable({
  providedIn: 'root'
})
export class NewsApi {
  private baseUrl = environment.newsProviderApiBaseUrl;
  private newsEndpointPath = environment.newsProviderNewsEndpointPath;
  private sourcesEndpointPath = environment.newsProviderSourcesEndpointPath;
  private apiKey = environment.newsProviderApiKey;
  private logoApi = inject(LogoApi);
  private http = inject(HttpClient);

  getSources(): Observable<Source[]> {
    return this.http.get<SourcesResponse>(`${this.baseUrl}${this.sourcesEndpointPath}`,{
      params: { apiKey: this.apiKey }}).pipe(
        map(response => SourceAssembler.withLogoApi(this.logoApi).toEntitiesFromResponse(response))
    );
  }

  getArticlesBySourceId(sourceId: string): Observable<Article[]> {
    return this.http.get<TopHeadlinesResponse>(`${this.baseUrl}${this.newsEndpointPath}`,{
      params: { apiKey: this.apiKey, sources: sourceId }}).pipe(
      map(response => ArticleAssembler.withLogoApi(this.logoApi).toEntitiesFromResponse(response))
    );
  }



}
