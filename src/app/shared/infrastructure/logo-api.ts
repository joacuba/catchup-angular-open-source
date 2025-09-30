import {environment} from '../../../environments/environment';
import {Source} from '../../news/domain/model/source.entity';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LogoApi {
  baseUrl = environment.logoProviderApiBaseUrl;

  constructor() {
  }

  getUrlToLogo(source: Source) {
    return `${this.baseUrl}${new URL(source.url).hostname}`;
  }
}


