import axios from 'axios';

export const searchAuthors = async (query) => {
  if (!query || query.length < 2) return [];
  
  try {
    const response = await axios.get(`https://openlibrary.org/search/authors.json`, {
      params: { q: query, limit: 5 }
    });
    
    return response.data.docs.map(doc => ({
      name: doc.name,
      external: true
    }));
  } catch (error) {
    console.error('Error fetching authors from OpenLibrary:', error);
    return [];
  }
};

export const searchBooks = async (query, authorName = '') => {
  if (!query || query.length < 2) return [];
  
  try {
    const searchQuery = authorName ? `${query} ${authorName}` : query;
    const response = await axios.get(`https://openlibrary.org/search.json`, {
      params: { 
        q: searchQuery, 
        limit: 5,
        fields: 'title,author_name'
      }
    });
    
    return response.data.docs.map(doc => ({
      title: doc.title,
      authorName: doc.author_name ? doc.author_name[0] : '',
      external: true
    }));
  } catch (error) {
    console.error('Error fetching books from OpenLibrary:', error);
    return [];
  }
};
