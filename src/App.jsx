import React, { useState, useEffect } from 'react';
import { Search, BookOpen, User, Star, X, Filter, Loader, Home, Sparkles, Moon, Sun, Grid, List, Download, History, BarChart3, Trash2, Clock, Eye, Book, BookMarked, Library, Bookmark } from 'lucide-react';

const BOOKS = [
  { key: '1', title: 'Harry Potter and the Philosopher\'s Stone', author_name: ['J.K. Rowling'], first_publish_year: 1997, language: ['eng'], cover_i: null, subject: ['Fantasy'], number_of_pages_median: 223 },
  { key: '2', title: 'To Kill a Mockingbird', author_name: ['Harper Lee'], first_publish_year: 1960, language: ['eng'], cover_i: null, subject: ['Classic'], number_of_pages_median: 324 },
  { key: '3', title: '1984', author_name: ['George Orwell'], first_publish_year: 1949, language: ['eng'], cover_i: null, subject: ['Dystopian'], number_of_pages_median: 328 },
  { key: '4', title: 'The Great Gatsby', author_name: ['F. Scott Fitzgerald'], first_publish_year: 1925, language: ['eng'], cover_i: null, subject: ['Classic'], number_of_pages_median: 180 },
  { key: '5', title: 'The Hobbit', author_name: ['J.R.R. Tolkien'], first_publish_year: 1937, language: ['eng'], cover_i: null, subject: ['Fantasy'], number_of_pages_median: 310 },
  { key: '6', title: 'The Hunger Games', author_name: ['Suzanne Collins'], first_publish_year: 2008, language: ['eng'], cover_i: null, subject: ['Dystopian'], number_of_pages_median: 374 },
  { key: '7', title: 'Pride and Prejudice', author_name: ['Jane Austen'], first_publish_year: 1813, language: ['eng'], cover_i: null, subject: ['Romance'], number_of_pages_median: 432 },
  { key: '8', title: 'The Alchemist', author_name: ['Paulo Coelho'], first_publish_year: 1988, language: ['eng'], cover_i: null, subject: ['Philosophy'], number_of_pages_median: 208 },
  { key: '9', title: 'The Book Thief', author_name: ['Markus Zusak'], first_publish_year: 2005, language: ['eng'], cover_i: null, subject: ['Historical'], number_of_pages_median: 552 },
  { key: '10', title: 'Brave New World', author_name: ['Aldous Huxley'], first_publish_year: 1932, language: ['eng'], cover_i: null, subject: ['Dystopian'], number_of_pages_median: 311 },
  { key: '11', title: 'The Fault in Our Stars', author_name: ['John Green'], first_publish_year: 2012, language: ['eng'], cover_i: null, subject: ['Romance'], number_of_pages_median: 313 },
  { key: '12', title: 'Lord of the Flies', author_name: ['William Golding'], first_publish_year: 1954, language: ['eng'], cover_i: null, subject: ['Classic'], number_of_pages_median: 224 },
  { key: '13', title: 'Animal Farm', author_name: ['George Orwell'], first_publish_year: 1945, language: ['eng'], cover_i: null, subject: ['Political'], number_of_pages_median: 112 },
  { key: '14', title: 'Sapiens', author_name: ['Yuval Noah Harari'], first_publish_year: 2011, language: ['eng'], cover_i: null, subject: ['History'], number_of_pages_median: 443 },
  { key: '15', title: 'The Kite Runner', author_name: ['Khaled Hosseini'], first_publish_year: 2003, language: ['eng'], cover_i: null, subject: ['Drama'], number_of_pages_median: 371 },
  { key: '16', title: 'The Catcher in the Rye', author_name: ['J.D. Salinger'], first_publish_year: 1951, language: ['eng'], cover_i: null, subject: ['Classic'], number_of_pages_median: 277 },
  { key: '17', title: 'Life of Pi', author_name: ['Yann Martel'], first_publish_year: 2001, language: ['eng'], cover_i: null, subject: ['Adventure'], number_of_pages_median: 319 },
  { key: '18', title: 'The Chronicles of Narnia', author_name: ['C.S. Lewis'], first_publish_year: 1950, language: ['eng'], cover_i: null, subject: ['Fantasy'], number_of_pages_median: 767 },
  { key: '19', title: 'Jane Eyre', author_name: ['Charlotte Bronte'], first_publish_year: 1847, language: ['eng'], cover_i: null, subject: ['Romance'], number_of_pages_median: 507 },
  { key: '20', title: 'Wuthering Heights', author_name: ['Emily Bronte'], first_publish_year: 1847, language: ['eng'], cover_i: null, subject: ['Romance'], number_of_pages_median: 464 },
  { key: '21', title: 'The Diary of a Young Girl', author_name: ['Anne Frank'], first_publish_year: 1947, language: ['eng'], cover_i: null, subject: ['Biography'], number_of_pages_median: 283 },
  { key: '22', title: 'Fahrenheit 451', author_name: ['Ray Bradbury'], first_publish_year: 1953, language: ['eng'], cover_i: null, subject: ['Dystopian'], number_of_pages_median: 249 },
  { key: '23', title: 'The Giver', author_name: ['Lois Lowry'], first_publish_year: 1993, language: ['eng'], cover_i: null, subject: ['Dystopian'], number_of_pages_median: 240 },
  { key: '24', title: 'Gone with the Wind', author_name: ['Margaret Mitchell'], first_publish_year: 1936, language: ['eng'], cover_i: null, subject: ['Historical'], number_of_pages_median: 1037 }
];

export default function BookFinder() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('title');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [favs, setFavs] = useState([]);
  const [mode, setMode] = useState('featured');
  const [dark, setDark] = useState(false);
  const [layout, setLayout] = useState('grid');
  const [history, setHistory] = useState([]);
  const [viewed, setViewed] = useState([]);
  const [stats, setStats] = useState(false);
  const [hist, setHist] = useState(false);
  const [filters, setFilters] = useState(false);
  const [year, setYear] = useState('');
  const [statuses, setStatuses] = useState({});
  const [ratings, setRatings] = useState({});
  const [notes, setNotes] = useState({});
  const [note, setNote] = useState('');
  const [page, setPage] = useState(1);
  const booksPerPage = 12;

  useEffect(() => {
    const load = (k, s) => { const d = localStorage.getItem(k); if (d) s(JSON.parse(d)); };
    load('favs', setFavs); load('history', setHistory); load('viewed', setViewed);
    load('statuses', setStatuses); load('ratings', setRatings); load('notes', setNotes);
    load('dark', setDark);
  }, []);

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setMode('search');
    setPage(1);
    const h = [query, ...history.filter(x => x !== query)].slice(0, 10);
    setHistory(h);
    localStorage.setItem('history', JSON.stringify(h));
    
    const results = BOOKS.filter(b => {
      const q = query.toLowerCase();
      if (type === 'title') return b.title.toLowerCase().includes(q);
      if (type === 'author') return b.author_name?.some(a => a.toLowerCase().includes(q));
      return false;
    }).filter(b => !year || b.first_publish_year === parseInt(year));
    
    setBooks(sortBooks(results));
    setLoading(false);
  };

  const sortBooks = (list) => {
    return [...list].sort((a, b) => {
      if (a.title.localeCompare(b.title)) return a.title.localeCompare(b.title);
      return 0;
    });
  };

  const toggleFav = (b) => {
    const nf = favs.find(f => f.key === b.key) ? favs.filter(f => f.key !== b.key) : [...favs, b];
    setFavs(nf);
    localStorage.setItem('favs', JSON.stringify(nf));
  };

  const view = (b) => {
    setSelected(b);
    setNote(notes[b.key] || '');
    const nv = [b, ...viewed.filter(v => v.key !== b.key)].slice(0, 10);
    setViewed(nv);
    localStorage.setItem('viewed', JSON.stringify(nv));
  };

  const saveNote = () => {
    const nn = { ...notes, [selected.key]: note };
    setNotes(nn);
    localStorage.setItem('notes', JSON.stringify(nn));
  };

  const setStatus = (s) => {
    const ns = { ...statuses, [selected.key]: s };
    setStatuses(ns);
    localStorage.setItem('statuses', JSON.stringify(ns));
  };

  const setRate = (r) => {
    const nr = { ...ratings, [selected.key]: r };
    setRatings(nr);
    localStorage.setItem('ratings', JSON.stringify(nr));
  };

  const exp = () => {
    const d = JSON.stringify(favs.map(b => ({ title: b.title, author: b.author_name?.join(', '), status: statuses[b.key], rating: ratings[b.key], notes: notes[b.key] })), null, 2);
    const blob = new Blob([d], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'books.json';
    a.click();
  };

  const getStats = () => ({
    total: favs.length,
    pages: favs.reduce((s, b) => s + (b.number_of_pages_median || 0), 0),
    done: Object.values(statuses).filter(s => s === 'done').length,
    reading: Object.values(statuses).filter(s => s === 'reading').length
  });

  const getBookIcon = (subject) => {
    const subj = subject?.[0]?.toLowerCase() || '';
    if (subj.includes('fantasy')) return Book;
    if (subj.includes('classic')) return BookMarked;
    if (subj.includes('dystopian')) return Library;
    if (subj.includes('romance')) return Bookmark;
    if (subj.includes('history')) return BookOpen;
    if (subj.includes('philosophy')) return BookMarked;
    if (subj.includes('adventure')) return Book;
    if (subj.includes('drama')) return Bookmark;
    if (subj.includes('biography')) return BookOpen;
    return Book;
  };

  const getBookColor = (subject) => {
    const subj = subject?.[0]?.toLowerCase() || '';
    if (subj.includes('fantasy')) return 'from-purple-400 to-pink-500';
    if (subj.includes('classic')) return 'from-amber-400 to-orange-500';
    if (subj.includes('dystopian')) return 'from-gray-400 to-slate-600';
    if (subj.includes('romance')) return 'from-rose-400 to-red-500';
    if (subj.includes('history')) return 'from-blue-400 to-indigo-500';
    if (subj.includes('philosophy')) return 'from-teal-400 to-cyan-500';
    if (subj.includes('adventure')) return 'from-green-400 to-emerald-500';
    if (subj.includes('drama')) return 'from-violet-400 to-purple-500';
    if (subj.includes('biography')) return 'from-yellow-400 to-amber-500';
    if (subj.includes('political')) return 'from-red-500 to-rose-600';
    return 'from-indigo-400 to-purple-500';
  };

  const cover = (b, sz = 'M') => b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-${sz}.jpg` : null;
  const isFav = (b) => favs.some(f => f.key === b.key);
  const display = sortBooks(mode === 'featured' ? BOOKS : books);
  
  const totalPages = Math.ceil(display.length / booksPerPage);
  const startIdx = (page - 1) * booksPerPage;
  const endIdx = startIdx + booksPerPage;
  const paginatedBooks = display.slice(startIdx, endIdx);
  
  const bg = dark ? 'bg-gray-900' : 'bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100';
  const txt = dark ? 'text-white' : 'text-gray-800';
  const card = dark ? 'bg-gray-800' : 'bg-white';

  return (
    <div className={`min-h-screen ${bg} p-4`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2">
              <button onClick={() => { setDark(!dark); localStorage.setItem('dark', JSON.stringify(!dark)); }} className={`p-3 ${card} rounded-xl shadow`}>
                {dark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-indigo-600" />}
              </button>
              <button onClick={() => setStats(!stats)} className={`p-3 ${card} rounded-xl shadow`}><BarChart3 size={20} /></button>
              <button onClick={() => setHist(!hist)} className={`p-3 ${card} rounded-xl shadow`}><History size={20} /></button>
              {favs.length > 0 && <button onClick={exp} className={`p-3 ${card} rounded-xl shadow`}><Download size={20} /></button>}
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={32} className="text-indigo-600" />
              <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Book Finder</h1>
              <Sparkles size={24} className="text-yellow-500" />
            </div>
            <button onClick={() => setLayout(layout === 'grid' ? 'list' : 'grid')} className={`p-3 ${card} rounded-xl shadow`}>
              {layout === 'grid' ? <List size={20} /> : <Grid size={20} />}
            </button>
          </div>
        </div>

        {stats && (
          <div className={`${card} rounded-2xl p-4 mb-6 shadow`}>
            <h3 className={`text-xl font-bold ${txt} mb-3`}>📊 Stats</h3>
            <div className="grid grid-cols-4 gap-3">
              {Object.entries(getStats()).map(([k, v]) => (
                <div key={k} className={`p-3 rounded-lg ${dark ? 'bg-gray-700' : 'bg-indigo-50'}`}>
                  <p className="text-2xl font-bold text-indigo-600">{v}</p>
                  <p className="text-sm">{k}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {hist && history.length > 0 && (
          <div className={`${card} rounded-2xl p-4 mb-6 shadow`}>
            <div className="flex justify-between mb-3">
              <h3 className={`text-xl font-bold ${txt}`}>🕐 History</h3>
              <button onClick={() => { setHistory([]); localStorage.removeItem('history'); }} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Clear</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {history.map((t, i) => (
                <button key={i} onClick={() => { setQuery(t); search(); }} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200">{t}</button>
              ))}
            </div>
          </div>
        )}

        {viewed.length > 0 && (
          <div className={`${card} rounded-2xl p-4 mb-6 shadow`}>
            <h3 className={`text-xl font-bold ${txt} mb-3 flex items-center gap-2`}><Eye size={20} /> Recent</h3>
            <div className="grid grid-cols-6 gap-3">
              {viewed.slice(0, 6).map(b => {
                const Icon = getBookIcon(b.subject);
                const gradient = getBookColor(b.subject);
                return (
                  <div key={b.key} onClick={() => view(b)} className="cursor-pointer">
                    {cover(b, 'S') ? (
                      <img src={cover(b, 'S')} alt={b.title} className="w-full h-32 object-cover rounded" />
                    ) : (
                      <div className={`w-full h-32 bg-gradient-to-br ${gradient} rounded flex items-center justify-center`}>
                        <Icon size={40} className="text-white" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className={`${card} rounded-2xl p-6 mb-6 shadow`}>
          <div className="flex gap-3 mb-4">
            {mode === 'search' && <button onClick={() => { setMode('featured'); setQuery(''); setBooks([]); }} className="px-4 py-3 bg-gray-200 rounded-xl"><Home size={20} /></button>}
            <div className="flex-1 relative">
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && search()} placeholder={`Search by ${type}...`} className={`w-full px-4 py-3 pr-12 border-2 ${dark ? 'bg-gray-700 border-gray-600 text-white' : 'border-indigo-200'} rounded-xl focus:outline-none focus:border-indigo-500`} />
              <Search className="absolute right-4 top-3.5 text-gray-400" size={20} />
            </div>
            <button onClick={search} disabled={loading} className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold">
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>

          <div className="flex gap-2 mb-4">
            {[{ v: 'title', i: BookOpen, l: 'Title' }, { v: 'author', i: User, l: 'Author' }].map(({ v, i: I, l }) => (
              <button key={v} onClick={() => setType(v)} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${type === v ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>
                <I size={16} /> {l}
              </button>
            ))}
            <button onClick={() => setFilters(!filters)} className={`flex items-center gap-2 px-4 py-2 rounded-lg ml-auto ${filters ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-200'}`}>
              <Filter size={16} /> Filters
            </button>
          </div>

          {filters && (
            <div className="flex gap-3 p-4 bg-indigo-50 rounded-xl mb-4">
              <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" className="px-3 py-2 border rounded-lg w-32" />
              <button onClick={() => setYear('')} className="px-3 py-2 bg-red-500 text-white rounded-lg">Clear</button>
            </div>
          )}
        </div>

        {favs.length > 0 && !selected && (
          <div className={`${card} rounded-2xl p-6 mb-6 shadow`}>
            <h2 className={`text-2xl font-bold ${txt} mb-4 flex items-center gap-2`}>
              <Star className="text-yellow-500 fill-yellow-500" /> Reading List ({favs.length})
            </h2>
            <div className="grid grid-cols-6 gap-3">
              {favs.map(b => {
                const Icon = getBookIcon(b.subject);
                const gradient = getBookColor(b.subject);
                return (
                  <div key={b.key} onClick={() => view(b)} className="cursor-pointer transform hover:-translate-y-1 transition">
                    {cover(b, 'S') ? (
                      <img src={cover(b, 'S')} alt={b.title} className="w-full h-40 object-cover rounded-lg" />
                    ) : (
                      <div className={`w-full h-40 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center`}>
                        <Icon size={48} className="text-white drop-shadow-lg" />
                      </div>
                    )}
                    <p className="text-sm font-bold mt-2 truncate">{b.title}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {loading && <div className="text-center py-20"><Loader className="animate-spin mx-auto text-indigo-600" size={40} /></div>}

        {!loading && !selected && display.length > 0 && (
          <>
            <div>
              <h2 className={`text-2xl font-bold ${txt} mb-4`}>{mode === 'featured' ? '📚 Featured Books' : '🔍 Results'} ({display.length})</h2>
              <div className={layout === 'grid' ? 'grid grid-cols-4 gap-6' : 'space-y-4'}>
                {paginatedBooks.map(b => {
                  const Icon = getBookIcon(b.subject);
                  const gradient = getBookColor(b.subject);
                  return (
                    <div key={b.key} className={`${card} rounded-2xl overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-2 transition`} onClick={() => view(b)}>
                      {cover(b) ? (
                        <img src={cover(b)} alt={b.title} className="w-full h-64 object-cover" />
                      ) : (
                        <div className={`w-full h-64 bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                          <Icon size={80} className="text-white drop-shadow-2xl" />
                        </div>
                      )}
                      <div className="p-4">
                        <h3 className={`font-bold text-lg ${txt} mb-2`}>{b.title}</h3>
                        <p className="text-gray-600 text-sm mb-3">{b.author_name?.join(', ')}</p>
                        <div className="flex justify-between items-center">
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold">{b.first_publish_year}</span>
                          <button onClick={(e) => { e.stopPropagation(); toggleFav(b); }} className="p-2 hover:bg-gray-100 rounded-full">
                            <Star size={20} className={isFav(b) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-400'} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 mb-8">
                <button 
                  onClick={() => setPage(p => Math.max(1, p - 1))} 
                  disabled={page === 1}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${page === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'}`}
                >
                  Previous
                </button>
                
                <div className="flex gap-2">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-12 h-12 rounded-xl font-bold transition-all ${page === i + 1 ? 'bg-indigo-600 text-white shadow-lg scale-110' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                
                <button 
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))} 
                  disabled={page === totalPages}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${page === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'}`}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {selected && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className={`${card} rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto`}>
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex justify-between items-center rounded-t-3xl">
                <h2 className="text-2xl font-bold text-white">Book Details</h2>
                <button onClick={() => setSelected(null)} className="p-2 bg-white/20 rounded-full"><X size={24} className="text-white" /></button>
              </div>
              <div className="p-6">
                <div className="flex gap-6 mb-6">
                  {cover(selected, 'L') ? (
                    <img src={cover(selected, 'L')} alt={selected.title} className="w-48 h-72 object-cover rounded-xl shadow-lg" />
                  ) : (
                    (() => {
                      const Icon = getBookIcon(selected.subject);
                      const gradient = getBookColor(selected.subject);
                      return (
                        <div className={`w-48 h-72 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                          <Icon size={100} className="text-white drop-shadow-2xl" />
                        </div>
                      );
                    })()
                  )}
                  <div className="flex-1">
                    <h3 className={`text-3xl font-black ${txt} mb-3`}>{selected.title}</h3>
                    <p className="text-xl text-indigo-600 font-bold mb-4">by {selected.author_name?.join(', ')}</p>
                    <p className={txt}><strong>Year:</strong> {selected.first_publish_year}</p>
                    <p className={txt}><strong>Pages:</strong> {selected.number_of_pages_median}</p>
                    
                    <div className="mt-4">
                      <p className="font-bold mb-2">Status:</p>
                      <div className="flex gap-2">
                        {['want', 'reading', 'done'].map(s => (
                          <button key={s} onClick={() => setStatus(s)} className={`px-3 py-1 rounded ${statuses[selected.key] === s ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>{s}</button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="font-bold mb-2">Rating:</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(r => (
                          <button key={r} onClick={() => setRate(r)}><Star size={24} className={ratings[selected.key] >= r ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'} /></button>
                        ))}
                      </div>
                    </div>

                    <button onClick={() => toggleFav(selected)} className={`mt-4 px-6 py-3 rounded-xl font-bold ${isFav(selected) ? 'bg-yellow-500 text-white' : 'bg-indigo-600 text-white'}`}>
                      {isFav(selected) ? 'Remove from List' : 'Add to List'}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-bold mb-2">Notes:</p>
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} className="w-full p-3 border-2 rounded-xl" rows="4" placeholder="Add your notes..."></textarea>
                  <button onClick={saveNote} className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold">Save Note</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}