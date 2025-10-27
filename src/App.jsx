import React, { useState, useEffect } from 'react';
import ArticleCard from './components/ArticleCard';
import ThemeToggle from './components/ThemeToggle'; 

const api = import.meta.env.VITE_API_KEY;

const PAGE_SIZE = 20;

const App = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  const [query, setQuery] = useState('business'); 
  
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!hasMore && page > 1) return;

    setLoading(true);
    setError(null);

    // const API_URL = `https://newsapi.org/v2/everything?q=${query}&sortBy=publishedAt&pageSize=${PAGE_SIZE}&page=${page}&apiKey=${api}`;
       const API_URL = `https://content.guardianapis.com/search?q=${query}&page=${page}&page-size=${PAGE_SIZE}&show-fields=thumbnail,bodyText&api-key=${api}`;

    fetch(API_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        // const newArticles = data.articles.filter(
        //   article => article.title && article.description
        // );

        const newArticles = data.response.results; 
        const totalPages = data.response.pages;


        setArticles(prevArticles => {
          return page === 1 ? newArticles : [...prevArticles, ...newArticles];
        });

        // if (newArticles.length === 0 || (articles.length + newArticles.length >= data.totalResults)) {
        //   setHasMore(false);
        // }

        if (page >= totalPages) {
          setHasMore(false);
        }
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setError(err.message || 'Something went wrong. Please try again.');
        setHasMore(false);
      })
      .finally(() => {
        setLoading(false);
      });
      
  }, [query, page]);

  useEffect(() => {
        const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 100 >= document.documentElement.offsetHeight &&
        !loading &&
        hasMore   
      ) {
        setPage(prevPage => prevPage + 1);
      }
    };

 
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loading, hasMore]);
  
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const updateQuery = (newQuery) => {
    setQuery(newQuery);
    setArticles([]);
    setPage(1);
    setHasMore(true);
    setError(null);
  };
  
  const handleSearchSubmit = (e) => {
    e.preventDefault(); 
    if (searchTerm.trim()) {
      updateQuery(searchTerm.trim());
    }
  };

  const handleCategoryClick = (newCategory) => {
    updateQuery(newCategory);
    setSearchTerm(''); 
  };

  const categories = ['business', 'entertainment', 'health', 'science', 'sports', 'technology'];

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen font-sans">
      <div className="container mx-auto p-4 md:p-8 relative">

         <ThemeToggle />
        
        <button
          onClick={toggleTheme}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
              React News Feed
            </h1>

            <form onSubmit={handleSearchSubmit} className="flex max-w-lg mx-auto mb-6">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for any keyword..."
                className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white p-3 rounded-r-lg hover:bg-blue-700 transition-colors"
              >
                Search
              </button>
            </form>
            <div className="flex justify-center flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`py-2 px-4 rounded-full font-semibold transition-colors
                    ${query === cat 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'}
                  `}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
        </header>

        <main>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <ArticleCard key={`${article.url}-${index}`} article={article} />
            ))}
          </div>
          

          {!loading && articles.length === 0 && !error && (
            <p className="text-center text-lg text-gray-500 dark:text-gray-400 col-span-full mt-10">
              No articles found for "{query}".
            </p>
          )}
        </main>

      </div>
    </div>
  );
};

export default App;

