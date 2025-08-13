import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

type Book = { id?: number; title: string; author: string; price: number };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Book Store';
  apiUrl = 'https://localhost:5001/api/books';
  http = inject(HttpClient);

  books: Book[] = [];
  form: Book = { title: '', author: '', price: 0 };

  ngOnInit() {
    this.load();
  }

  load() {
    this.http.get<Book[]>(this.apiUrl).subscribe({
      next: (data) => this.books = data
    });
  }

  add() {
    if (!this.form.title || !this.form.author || this.form.price <= 0) return;
    this.http.post<Book>(this.apiUrl, this.form).subscribe({
      next: (b) => {
        this.books = [...this.books, b];
        this.form = { title: '', author: '', price: 0 };
      }
    });
  }
}
