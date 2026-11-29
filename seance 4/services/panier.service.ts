import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PanierService {
  articles: string[] = [];

  ajouter(nom: string) {
    if (nom !== '') {
      this.articles.push(nom);
    }
  }

  vider() {
    this.articles = [];
  }
}
