import * as yup from 'yup';

export const bookValidationSchema = yup.object({
  title: yup
    .string()
    .required('Title is required')
    .min(1, 'Title must be at least 1 character')
    .max(200, 'Title must not exceed 200 characters'),
  author: yup
    .string()
    .required('Author is required')
    .min(2, 'Author must be at least 2 characters')
    .max(100, 'Author must not exceed 100 characters'),
  genre: yup
    .string()
    .required('Genre is required')
    .min(2, 'Genre must be at least 2 characters')
    .max(50, 'Genre must not exceed 50 characters'),
  publishedYear: yup
    .number()
    .required('Published year is required')
    .min(1000, 'Published year must be at least 1000')
    .max(new Date().getFullYear(), `Published year cannot be in the future`),
  status: yup
    .string()
    .required('Status is required')
    .oneOf(['Available', 'Issued'], 'Status must be either Available or Issued'),
  isbn: yup
    .string()
    .optional()
    .matches(
      /^(?:ISBN(?:-1[03])?:? )?(?=[0-9X]{10}$|(?=(?:[0-9]+[- ]){3})[- 0-9X]{13}$|97[89][0-9]{10}$|(?=(?:[0-9]+[- ]){4})[- 0-9]{17}$)(?:97[89][- ]?)?[0-9]{1,5}[- ]?[0-9]+[- ]?[0-9]+[- ]?[0-9X]$/,
      'Please enter a valid ISBN'
    ),
  description: yup
    .string()
    .optional()
    .max(1000, 'Description must not exceed 1000 characters'),
});