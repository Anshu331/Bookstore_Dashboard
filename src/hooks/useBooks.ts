
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookApi } from '../services/api';
import { Book, BookFormData } from '../types/book';

export const useBooks = () => {
  return useQuery({
    queryKey: ['books'],
    queryFn: bookApi.getBooks,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (replaces cacheTime)
  });
};

export const useBook = (id: string) => {
  return useQuery({
    queryKey: ['book', id],
    queryFn: () => bookApi.getBook(id),
    enabled: !!id,
  });
};

export const useCreateBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bookApi.createBook,
    onMutate: async (newBook: BookFormData) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['books'] });

      // Snapshot the previous value
      const previousBooks = queryClient.getQueryData<Book[]>(['books']);

      // Optimistically update to the new value
      const optimisticBook: Book = {
        id: `temp-${Date.now()}`,
        ...newBook,
      };

      queryClient.setQueryData<Book[]>(['books'], (old) => 
        old ? [...old, optimisticBook] : [optimisticBook]
      );

      // Return a context object with the snapshotted value
      return { previousBooks, optimisticBook };
    },
    onError: (err, newBook, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousBooks) {
        queryClient.setQueryData(['books'], context.previousBooks);
      }
    },
    onSuccess: (data, variables, context) => {
      // Replace the optimistic book with the real data
      queryClient.setQueryData<Book[]>(['books'], (old) => {
        if (!old) return [data];
        return old.map(book => 
          book.id === context?.optimisticBook.id ? data : book
        );
      });
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};

export const useUpdateBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: BookFormData }) =>
      bookApi.updateBook(id, data),
    onMutate: async ({ id, data }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['books'] });

      // Snapshot the previous value
      const previousBooks = queryClient.getQueryData<Book[]>(['books']);

      // Optimistically update to the new value
      queryClient.setQueryData<Book[]>(['books'], (old) => {
        if (!old) return [];
        return old.map(book => 
          (book.id === id || book._id === id) 
            ? { ...book, ...data } 
            : book
        );
      });

      // Return a context object with the snapshotted value
      return { previousBooks };
    },
    onError: (err, variables, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousBooks) {
        queryClient.setQueryData(['books'], context.previousBooks);
      }
    },
    onSuccess: (data, { id }) => {
      // Update with the server response
      queryClient.setQueryData<Book[]>(['books'], (old) => {
        if (!old) return [data];
        return old.map(book => 
          (book.id === id || book._id === id) ? data : book
        );
      });
      
      // Update the individual book cache if it exists
      queryClient.setQueryData(['book', id], data);
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};

export const useDeleteBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bookApi.deleteBook,
    onMutate: async (bookId: string) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['books'] });

      // Snapshot the previous value
      const previousBooks = queryClient.getQueryData<Book[]>(['books']);

      // Optimistically update to the new value
      queryClient.setQueryData<Book[]>(['books'], (old) => {
        if (!old) return [];
        return old.filter(book => book.id !== bookId && book._id !== bookId);
      });

      // Return a context object with the snapshotted value
      return { previousBooks };
    },
    onError: (err, bookId, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousBooks) {
        queryClient.setQueryData(['books'], context.previousBooks);
      }
    },
    onSuccess: (data, bookId) => {
      // Remove from individual book cache
      queryClient.removeQueries({ queryKey: ['book', bookId] });
    },
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};