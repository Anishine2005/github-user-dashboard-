import React, { useState, useEffect } from 'react';

const App = () => {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  // Function to fetch data from GitHub API
  const fetchUsers = async (searchQuery, pageNum) => {
    if (!searchQuery) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://api.github.com/search/users?q=${searchQuery}&page=${pageNum}&per_page=9`
      );
      if (!response.ok) throw new Error('API limit reached or network error');
      const data = await response.json();
      setUsers(data.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle the form submission
  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchUsers(query, 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
          GitHub Explorer
        </h1>
        
        {/* Task: Search Feature */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-10 shadow-sm">
          <input 
            type="text" 
            className="flex-grow p-4 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            placeholder="Search GitHub users..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="bg-blue-600 text-white px-8 py-4 rounded-r-lg font-bold hover:bg-blue-700 transition">
            Search
          </button>
        </form>

        {/* Task: Loading & Error States */}
        {loading && (
          <div className="text-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-blue-600 font-medium">Fetching users...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-8" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Task: Responsive Layout (Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map(user => (
            <div key={user.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition flex flex-col items-center text-center">
              <img src={user.avatar_url} alt={user.login} className="w-24 h-24 rounded-full mb-4 border-4 border-gray-100" />
              <h2 className="text-xl font-bold text-gray-800 mb-2">@{user.login}</h2>
              <a 
                href={user.html_url} 
                target="_blank" 
                rel="noreferrer" 
                className="text-blue-500 hover:underline font-medium"
              >
                View Profile
              </a>
            </div>
          ))}
        </div>

        {/* Task: Pagination */}
        {users.length > 0 && !loading && (
          <div className="mt-12 flex justify-center items-center gap-6">
            <button 
              disabled={page === 1}
              onClick={() => { setPage(p => p - 1); fetchUsers(query, page - 1); }}
              className="px-6 py-2 bg-white border rounded-full shadow hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition font-semibold"
            >
              Previous
            </button>
            <span className="text-gray-600 font-medium">Page {page}</span>
            <button 
              onClick={() => { setPage(p => p + 1); fetchUsers(query, page + 1); }}
              className="px-6 py-2 bg-white border rounded-full shadow hover:bg-gray-50 transition font-semibold"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;