import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Paper,
  Typography,
  IconButton
} from '@mui/material';
import { Close, Visibility, VisibilityOff } from '@mui/icons-material';

const ObscureMode = ({ quote, onClose }) => {
  const [words, setWords] = useState([]);
  const [hiddenCount, setHiddenCount] = useState(0);

  useEffect(() => {
    if (quote) {
      const wordArray = quote.text.split(/(\s+)/).filter(w => w.trim());
      setWords(wordArray.map(word => ({ text: word, hidden: false })));
      setHiddenCount(0);
    }
  }, [quote]);

  const hideMoreWords = () => {
    const visibleIndices = words
      .map((word, index) => (!word.hidden ? index : -1))
      .filter(index => index !== -1);

    if (visibleIndices.length === 0) return;

    // Hide 1-3 random words at a time
    const numToHide = Math.min(
      Math.floor(Math.random() * 3) + 1,
      visibleIndices.length
    );

    const indicesToHide = [];
    for (let i = 0; i < numToHide; i++) {
      const randomIndex = Math.floor(Math.random() * visibleIndices.length);
      indicesToHide.push(visibleIndices[randomIndex]);
      visibleIndices.splice(randomIndex, 1);
    }

    const newWords = words.map((word, index) => ({
      ...word,
      hidden: word.hidden || indicesToHide.includes(index)
    }));

    setWords(newWords);
    setHiddenCount(hiddenCount + numToHide);
  };

  const revealAll = () => {
    setWords(words.map(word => ({ ...word, hidden: false })));
    setHiddenCount(0);
  };

  const reset = () => {
    if (quote) {
      const wordArray = quote.text.split(/(\s+)/).filter(w => w.trim());
      setWords(wordArray.map(word => ({ text: word, hidden: false })));
      setHiddenCount(0);
    }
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
        Obscure Mode
      </Typography>
      
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Hide words progressively to test your memory
      </Typography>

      <Box sx={{ 
        my: 3, 
        p: 3, 
        backgroundColor: 'background.default',
        borderRadius: 1,
        minHeight: 150,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Typography variant="h6" sx={{ lineHeight: 2 }}>
          {words.map((word, index) => (
            <span key={index}>
              {word.hidden ? (
                <span style={{ 
                  backgroundColor: '#ddd', 
                  color: 'transparent',
                  userSelect: 'none'
                }}>
                  {word.text}
                </span>
              ) : (
                word.text
              )}
              {' '}
            </span>
          ))}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Button
          variant="contained"
          startIcon={<VisibilityOff />}
          onClick={hideMoreWords}
          disabled={hiddenCount === words.length}
        >
          Hide More
        </Button>
        <Button
          variant="outlined"
          startIcon={<Visibility />}
          onClick={revealAll}
          disabled={hiddenCount === 0}
        >
          Reveal All
        </Button>
        <Button
          variant="outlined"
          onClick={reset}
        >
          Reset
        </Button>
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
        Progress: {hiddenCount} / {words.length} words hidden
      </Typography>
    </Paper>
  );
};

export default ObscureMode;
