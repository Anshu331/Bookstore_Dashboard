

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { X } from 'lucide-react';
import { BookFormData, Book } from '../types/book';
import { bookValidationSchema } from '../utils/validation';
import LoadingSkeleton from './LoadingSkeleton';

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BookFormData) => void;
  book?: Book | null;
  isLoading?: boolean;
  isSubmitting?: boolean;
}

const BookModal: React.FC<BookModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  book,
  isLoading = false,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<BookFormData>({
    resolver: yupResolver(bookValidationSchema),
    mode: 'onChange',
  });

  useEffect(() => {
    if (book) {
      reset({
        title: book.title,
        author: book.author,
        genre: book.genre,
        publishedYear: book.publishedYear,
        status: book.status,
        isbn: book.isbn || '',
        description: book.description || '',
      });
    } else {
      reset({
        title: '',
        author: '',
        genre: '',
        publishedYear: new Date().getFullYear(),
        status: 'Available',
        isbn: '',
        description: '',
      });
    }
  }, [book, reset]);

  const handleFormSubmit = (data: BookFormData) => {
    onSubmit(data);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  const genres = [
    'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Romance',
    'Thriller', 'Biography', 'History', 'Self-Help', 'Poetry', 'Drama',
    'Horror', 'Adventure', 'Children', 'Young Adult', 'Dystopian Fiction', 'Other'
  ];

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center px-2 sm:px-4">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl sm:mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-lg">
          <h3 className="text-lg font-semibold text-gray-900 text-sm sm:text-lg">
            {book ? 'Edit Book' : 'Add New Book'}
          </h3>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X className="h-5 sm:h-6 w-5 sm:w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="px-4 sm:px-6 py-6">
          {isLoading ? (
            <LoadingSkeleton type="form" />
          ) : (
            <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
              {/* Title and Author */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('title')}
                    type="text"
                    className={`block w-full px-3 py-2 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                      errors.title ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter book title"
                  />
                  {errors.title && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.title.message}</p>}
                </div>

                {/* Author */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Author <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('author')}
                    type="text"
                    className={`block w-full px-3 py-2 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                      errors.author ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter author name"
                  />
                  {errors.author && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.author.message}</p>}
                </div>
              </div>

              {/* Genre & Published Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Genre <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('genre')}
                    className={`block w-full px-3 py-2 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                      errors.genre ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select genre</option>
                    {genres.map((genre) => (
                      <option key={genre} value={genre}>
                        {genre}
                      </option>
                    ))}
                  </select>
                  {errors.genre && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.genre.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Published Year <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('publishedYear')}
                    type="number"
                    min="1000"
                    max={new Date().getFullYear()}
                    className={`block w-full px-3 py-2 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                      errors.publishedYear ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter published year"
                  />
                  {errors.publishedYear && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.publishedYear.message}</p>}
                </div>
              </div>

              {/* Status & ISBN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('status')}
                    className={`block w-full px-3 py-2 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                      errors.status ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="Available">Available</option>
                    <option value="Issued">Issued</option>
                  </select>
                  {errors.status && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.status.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">ISBN</label>
                  <input
                    {...register('isbn')}
                    type="text"
                    className={`block w-full px-3 py-2 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ${
                      errors.isbn ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter ISBN (optional)"
                  />
                  {errors.isbn && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.isbn.message}</p>}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 sm:mb-2">Description</label>
                <textarea
                  {...register('description')}
                  rows={4}
                  className={`block w-full px-3 py-2 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter book description (optional)"
                />
                {errors.description && <p className="mt-1 text-xs sm:text-sm text-red-600">{errors.description.message}</p>}
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !isValid}
                  className="px-6 py-3 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {book ? 'Updating...' : 'Adding...'}
                    </>
                  ) : (
                    <>{book ? 'Update Book' : 'Add Book'}</>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookModal;



