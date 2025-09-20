export interface Book {
  _id?: string;
  id?: string;
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: 'Available' | 'Issued';
  isbn?: string;
  description?: string;
}

export interface BookFormData {
  title: string;
  author: string;
  genre: string;
  publishedYear: number;
  status: 'Available' | 'Issued';
  isbn?: string;
  description?: string;
}

export interface BookFilters {
  search: string;
  genre: string;
  status: string;
}

export interface PaginationData {
  currentPage: number;
  totalPages: number;
  totalBooks: number;
  booksPerPage: number;
}