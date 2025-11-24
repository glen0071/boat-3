import React, { useState } from 'react';
import {
  Container,
  CssBaseline,
  ThemeProvider,
  createTheme,
  AppBar,
  Toolbar,
  Typography,
  Box
} from '@mui/material';
import { LocalLibrary } from '@mui/icons-material';
import QuoteForm from './components/QuoteForm';
import QuotesList from './components/QuotesList';
import ObscureMode from './components/ObscureMode';
import FillBlanks from './components/FillBlanks';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
    },
    secondary: {
      main: '#ff9800',
    },
  },
});

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [currentGame, setCurrentGame] = useState(null);
  const [selectedQuote, setSelectedQuote] = useState(null);

  const handleQuoteAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handlePlayGame = (gameType, quote) => {
    setSelectedQuote(quote);
    setCurrentGame(gameType);
  };

  const handleCloseGame = () => {
    setCurrentGame(null);
    setSelectedQuote(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <LocalLibrary sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            boat - Beautiful Quotes Organizer
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {currentGame === null ? (
          <>
            <QuoteForm onQuoteAdded={handleQuoteAdded} />
            <QuotesList 
              refreshTrigger={refreshTrigger} 
              onPlayGame={handlePlayGame}
            />
          </>
        ) : currentGame === 'obscure' ? (
          <ObscureMode quote={selectedQuote} onClose={handleCloseGame} />
        ) : (
          <FillBlanks quote={selectedQuote} onClose={handleCloseGame} />
        )}
      </Container>

      <Box sx={{ 
        textAlign: 'center', 
        py: 3, 
        mt: 4, 
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider'
      }}>
        <Typography variant="body2" color="text.secondary">
          All data is stored locally in your browser. Privacy first! 🔒
        </Typography>
      </Box>
    </ThemeProvider>
  );
}

export default App;
