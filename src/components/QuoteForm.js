import React, { useState, useEffect } from 'react';
import {
  TextField,
  Autocomplete,
  Button,
  Box,
  Paper,
  Typography,
  CircularProgress
} from '@mui/material';
import { db } from '../db';
import { searchAuthors, searchBooks } from '../api';

const QuoteForm = ({ onQuoteAdded }) => {
  const [quoteText, setQuoteText] = useState('');
  const [authorInput, setAuthorInput] = useState('');
  const [bookInput, setBookInput] = useState('');
  const [authorOptions, setAuthorOptions] = useState([]);
  const [bookOptions, setBookOptions] = useState([]);
  const [loadingAuthors, setLoadingAuthors] = useState(false);
  const [loadingBooks, setLoadingBooks] = useState(false);

  // Fetch local authors and merge with API results
  useEffect(() => {
    const fetchAuthors = async () => {
      if (authorInput.length < 2) {
        setAuthorOptions([]);
        return;
      }

      setLoadingAuthors(true);
      
      // Get local authors
      const localAuthors = await db.authors
        .filter(author => author.name.toLowerCase().includes(authorInput.toLowerCase()))
        .toArray();
      
      // Get API authors
      const apiAuthors = await searchAuthors(authorInput);
      
      // Merge and deduplicate
      const allAuthors = [
        ...localAuthors.map(a => ({ name: a.name, id: a.id, local: true })),
        ...apiAuthors.filter(apiAuthor => 
          !localAuthors.some(localAuthor => 
            localAuthor.name.toLowerCase() === apiAuthor.name.toLowerCase()
          )
        )
      ];
      
      setAuthorOptions(allAuthors);
      setLoadingAuthors(false);
    };

    const timer = setTimeout(fetchAuthors, 300);
    return () => clearTimeout(timer);
  }, [authorInput]);

  // Fetch local books and merge with API results
  useEffect(() => {
    const fetchBooks = async () => {
      if (bookInput.length < 2) {
        setBookOptions([]);
        return;
      }

      setLoadingBooks(true);
      
      // Get local books
      const localBooks = await db.books
        .filter(book => book.title.toLowerCase().includes(bookInput.toLowerCase()))
        .toArray();
      
      // Get author names for local books
      const booksWithAuthors = await Promise.all(
        localBooks.map(async book => {
          const author = await db.authors.get(book.authorId);
          return {
            ...book,
            authorName: author ? author.name : '',
            local: true
          };
        })
      );
      
      // Get API books
      const apiBooks = await searchBooks(bookInput, authorInput);
      
      // Merge and deduplicate
      const allBooks = [
        ...booksWithAuthors,
        ...apiBooks.filter(apiBook => 
          !booksWithAuthors.some(localBook => 
            localBook.title.toLowerCase() === apiBook.title.toLowerCase()
          )
        )
      ];
      
      setBookOptions(allBooks);
      setLoadingBooks(false);
    };

    const timer = setTimeout(fetchBooks, 300);
    return () => clearTimeout(timer);
  }, [bookInput, authorInput]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!quoteText.trim()) {
      alert('Please enter a quote');
      return;
    }

    // Find or create author
    let authorId;
    const existingAuthor = await db.authors
      .filter(a => a.name.toLowerCase() === authorInput.toLowerCase())
      .first();
    
    if (existingAuthor) {
      authorId = existingAuthor.id;
    } else if (authorInput.trim()) {
      authorId = await db.authors.add({ name: authorInput.trim() });
    }

    // Find or create book
    let bookId;
    if (bookInput.trim()) {
      const existingBook = await db.books
        .filter(b => b.title.toLowerCase() === bookInput.toLowerCase() && b.authorId === authorId)
        .first();
      
      if (existingBook) {
        bookId = existingBook.id;
      } else {
        bookId = await db.books.add({ 
          title: bookInput.trim(), 
          authorId: authorId 
        });
      }
    }

    // Add quote
    await db.quotes.add({
      text: quoteText.trim(),
      authorId: authorId,
      bookId: bookId,
      starred: false
    });

    // Reset form
    setQuoteText('');
    setAuthorInput('');
    setBookInput('');
    setAuthorOptions([]);
    setBookOptions([]);

    if (onQuoteAdded) {
      onQuoteAdded();
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        Add a New Quote
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Quote"
          value={quoteText}
          onChange={(e) => setQuoteText(e.target.value)}
          margin="normal"
          required
          placeholder="Enter your favorite quote..."
        />
        
        <Autocomplete
          freeSolo
          options={authorOptions}
          getOptionLabel={(option) => typeof option === 'string' ? option : option.name}
          loading={loadingAuthors}
          inputValue={authorInput}
          onInputChange={(event, newValue) => setAuthorInput(newValue)}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Author"
              margin="normal"
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <>
                    {loadingAuthors ? <CircularProgress color="inherit" size={20} /> : null}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
          renderOption={(props, option) => {
            const { key, ...otherProps } = props;
            return (
              <li key={key} {...otherProps}>
                {option.name} {option.local ? '(saved)' : ''}
              </li>
            );
          }}
        />
        
        <Autocomplete
          freeSolo
          options={bookOptions}
          getOptionLabel={(option) => typeof option === 'string' ? option : option.title}
          loading={loadingBooks}
          inputValue={bookInput}
          onInputChange={(event, newValue) => setBookInput(newValue)}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Book"
              margin="normal"
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <>
                    {loadingBooks ? <CircularProgress color="inherit" size={20} /> : null}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
          renderOption={(props, option) => {
            const { key, ...otherProps } = props;
            return (
              <li key={key} {...otherProps}>
                {option.title}
                {option.authorName && ` - ${option.authorName}`}
                {option.local ? ' (saved)' : ''}
              </li>
            );
          }}
        />
        
        <Button 
          type="submit" 
          variant="contained" 
          color="primary" 
          size="large"
          fullWidth
          sx={{ mt: 2 }}
        >
          Add Quote
        </Button>
      </Box>
    </Paper>
  );
};

export default QuoteForm;
