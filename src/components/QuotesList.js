import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Button
} from '@mui/material';
import { Star, StarBorder, Psychology, Create } from '@mui/icons-material';
import { db } from '../db';

const QuotesList = ({ refreshTrigger, onPlayGame }) => {
  const [quotes, setQuotes] = useState([]);

  const loadQuotes = async () => {
    const allQuotes = await db.quotes.toArray();
    
    // Get author and book info for each quote
    const quotesWithDetails = await Promise.all(
      allQuotes.map(async (quote) => {
        const author = quote.authorId ? await db.authors.get(quote.authorId) : null;
        const book = quote.bookId ? await db.books.get(quote.bookId) : null;
        return {
          ...quote,
          authorName: author ? author.name : 'Unknown',
          bookTitle: book ? book.title : ''
        };
      })
    );

    setQuotes(quotesWithDetails);
  };

  useEffect(() => {
    loadQuotes();
  }, [refreshTrigger]);

  const toggleStar = async (quoteId, currentStarred) => {
    await db.quotes.update(quoteId, { starred: !currentStarred });
    loadQuotes();
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h5" gutterBottom>
        My Quotes ({quotes.length})
      </Typography>
      
      {quotes.length === 0 ? (
        <Typography color="text.secondary" sx={{ mt: 2 }}>
          No quotes yet. Add your first quote above!
        </Typography>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {quotes.map((quote) => (
            <Card elevation={2} key={quote.id}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Typography variant="body1" sx={{ flex: 1, fontStyle: 'italic', mb: 2 }}>
                      "{quote.text}"
                    </Typography>
                    <IconButton 
                      onClick={() => toggleStar(quote.id, quote.starred)}
                      color={quote.starred ? 'warning' : 'default'}
                    >
                      {quote.starred ? <Star /> : <StarBorder />}
                    </IconButton>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                    <Typography variant="body2" color="text.secondary">
                      — {quote.authorName}
                    </Typography>
                    {quote.bookTitle && (
                      <Chip label={quote.bookTitle} size="small" />
                    )}
                  </Box>

                  {quote.starred && (
                    <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                      <Button
                        size="small"
                        startIcon={<Psychology />}
                        onClick={() => onPlayGame('obscure', quote)}
                        variant="outlined"
                      >
                        Obscure Mode
                      </Button>
                      <Button
                        size="small"
                        startIcon={<Create />}
                        onClick={() => onPlayGame('blanks', quote)}
                        variant="outlined"
                      >
                        Fill Blanks
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default QuotesList;
