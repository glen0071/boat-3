import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Paper,
  Typography,
  TextField,
  IconButton,
  Chip
} from '@mui/material';
import { Close, CheckCircle, Cancel } from '@mui/icons-material';

const FillBlanks = ({ quote, onClose }) => {
  const [blanks, setBlanks] = useState([]);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (quote) {
      const words = quote.text.split(/\s+/);
      const numBlanks = Math.max(1, Math.floor(words.length * 0.3)); // 30% of words as blanks
      
      // Randomly select words to blank out
      const blankIndices = new Set();
      while (blankIndices.size < numBlanks) {
        const randomIndex = Math.floor(Math.random() * words.length);
        // Don't blank out very short words
        if (words[randomIndex].length > 3) {
          blankIndices.add(randomIndex);
        }
      }

      const blanksArray = words.map((word, index) => ({
        word,
        isBlank: blankIndices.has(index),
        index
      }));

      setBlanks(blanksArray);
      setAnswers({});
      setShowResults(false);
    }
  }, [quote]);

  const handleAnswerChange = (index, value) => {
    setAnswers({
      ...answers,
      [index]: value
    });
  };

  const checkAnswers = () => {
    setShowResults(true);
  };

  const reset = () => {
    setAnswers({});
    setShowResults(false);
  };

  const isCorrect = (index) => {
    const blank = blanks[index];
    const answer = answers[index] || '';
    return answer.trim().toLowerCase() === blank.word.toLowerCase();
  };

  const getScore = () => {
    const totalBlanks = blanks.filter(b => b.isBlank).length;
    const correctAnswers = blanks.filter((b, i) => b.isBlank && isCorrect(i)).length;
    return { correct: correctAnswers, total: totalBlanks };
  };

  return (
    <Paper elevation={3} sx={{ p: 3, position: 'relative' }}>
      <IconButton
        sx={{ position: 'absolute', right: 8, top: 8 }}
        onClick={onClose}
      >
        <Close />
      </IconButton>

      <Typography variant="h5" gutterBottom>
        Fill in the Blanks
      </Typography>
      
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Complete the quote by filling in the missing words
      </Typography>

      <Box sx={{ 
        my: 3, 
        p: 3, 
        backgroundColor: 'background.default',
        borderRadius: 1,
        minHeight: 150
      }}>
        <Typography variant="h6" component="div" sx={{ lineHeight: 2.5 }}>
          {blanks.map((blank, index) => (
            <span key={index}>
              {blank.isBlank ? (
                <TextField
                  size="small"
                  value={answers[index] || ''}
                  onChange={(e) => handleAnswerChange(index, e.target.value)}
                  disabled={showResults}
                  sx={{ 
                    mx: 0.5,
                    width: Math.max(100, blank.word.length * 15),
                    verticalAlign: 'middle'
                  }}
                  InputProps={{
                    sx: {
                      backgroundColor: showResults
                        ? isCorrect(index) ? '#c8e6c9' : '#ffcdd2'
                        : 'white'
                    }
                  }}
                />
              ) : (
                blank.word
              )}
              {' '}
            </span>
          ))}
        </Typography>

        {showResults && (
          <Box sx={{ mt: 3 }}>
            <Chip
              icon={getScore().correct === getScore().total ? <CheckCircle /> : <Cancel />}
              label={`Score: ${getScore().correct} / ${getScore().total}`}
              color={getScore().correct === getScore().total ? 'success' : 'warning'}
            />
            
            <Typography variant="body2" sx={{ mt: 2 }}>
              <strong>Answers:</strong>
            </Typography>
            {blanks
              .filter(b => b.isBlank)
              .map((blank, i) => (
                <Typography key={i} variant="body2" color="text.secondary">
                  {blank.word} {!isCorrect(blank.index) && `(you entered: ${answers[blank.index] || '(empty)'})`}
                </Typography>
              ))
            }
          </Box>
        )}
      </Box>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {!showResults ? (
          <Button
            variant="contained"
            onClick={checkAnswers}
            disabled={Object.keys(answers).length === 0}
          >
            Check Answers
          </Button>
        ) : (
          <Button
            variant="contained"
            onClick={reset}
          >
            Try Again
          </Button>
        )}
      </Box>
    </Paper>
  );
};

export default FillBlanks;
