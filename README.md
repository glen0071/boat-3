# boat - Beautiful Quotes Organizer & Memorization Tool

A privacy-first React application for organizing and memorizing your favorite quotations. All data is stored locally in your browser using IndexedDB.

![boat app](https://img.shields.io/badge/React-19.2.0-blue)
![Material-UI](https://img.shields.io/badge/Material--UI-7.3.5-purple)
![Dexie](https://img.shields.io/badge/Dexie-4.2.1-green)

## Features

✨ **Beautiful UI** - Modern, responsive design using Material-UI  
📝 **Quote Management** - Add quotes with author and book information  
⭐ **Star Favorites** - Mark quotes for memorization  
🎮 **Two Memorization Games**:
- **Obscure Mode** - Progressively hide words to test your memory
- **Fill in the Blanks** - Complete quotes by filling in missing words

🔍 **Smart Autocomplete** - Suggestions from both local storage and OpenLibrary API  
🔒 **Privacy First** - All data stored locally (no backend, no tracking)

## Tech Stack

- **React** - Frontend framework
- **Material-UI** - Component library for beautiful UI
- **Dexie.js** - IndexedDB wrapper for local storage
- **OpenLibrary API** - External author/book suggestions
- **Axios** - HTTP client for API calls

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/glen0071/boat-3.git
cd boat-3
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at [http://localhost:3000](http://localhost:3000).

## Usage

### Adding Quotes

1. Enter your quote in the large text area
2. Type the author's name - autocomplete suggestions will appear from your saved entries and OpenLibrary
3. Optionally add the book title (also with autocomplete)
4. Click "Add Quote"

### Managing Quotes

- Click the star icon to mark a quote for memorization
- Starred quotes display game buttons

### Playing Memorization Games

**Obscure Mode:**
1. Click "Obscure Mode" on a starred quote
2. Click "Hide More" to progressively hide words
3. Try to recall the hidden words
4. Use "Reveal All" to check yourself

**Fill in the Blanks:**
1. Click "Fill Blanks" on a starred quote
2. Type the missing words in the text fields
3. Click "Check Answers" to see your score
4. Review correct answers and try again

## Building for Production

Create an optimized production build:

```bash
npm run build
```

The build folder will contain the optimized files ready for deployment.

## Deployment

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/boat-3",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy:
```bash
npm run deploy
```

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Data Storage

All data is stored locally in your browser using IndexedDB with the following schema:

- **quotes**: id, text, authorId, bookId, starred
- **authors**: id, name
- **books**: id, title, authorId

Your data persists across sessions but is specific to your browser. To backup, consider exporting the database periodically.

## Privacy

🔒 **boat** is completely private and local:
- No user accounts or authentication required
- No data sent to any servers (except OpenLibrary for suggestions)
- All quotes and personal data stored only in your browser
- No tracking or analytics

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- OpenLibrary API for author and book suggestions
- Material-UI for the beautiful component library
- Dexie.js for simplified IndexedDB access
