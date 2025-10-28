# 📚 Book Finder Application

A comprehensive book search and management application built for college students to discover, organize, and track their reading journey.

## ✨ Features

### 🔍 Search & Discovery
- **Multiple Search Methods**: Search by title or author
- **Advanced Filters**: Filter by publication year and language
- **Search History**: Quick access to recent searches
- **Genre-Based Organization**: Books categorized by genre with unique icons

### 📖 Book Management
- **Reading List**: Save favorite books to your personal collection
- **Reading Status**: Track books as "Want to Read", "Reading", or "Done"
- **5-Star Rating System**: Rate your books
- **Personal Notes**: Add custom notes to each book

### 🎨 User Experience
- **Dark/Light Mode**: Toggle between themes
- **Grid/List View**: Switch between viewing layouts
- **Pagination**: 12 books per page for easy browsing
- **Recently Viewed**: Quick access to previously viewed books
- **Responsive Design**: Works on all devices

### 📊 Statistics & Data
- **Reading Stats**: Track total books, pages read, and reading progress
- **Export Feature**: Download your reading list as JSON
- **Local Storage**: All data persists across sessions

### 🎨 Visual Design
- **Genre-Based Icons**: Each genre has unique icon and color scheme
  - 📖 Fantasy (Purple-Pink)
  - 📚 Classic (Amber-Orange)
  - 🏢 Dystopian (Gray-Slate)
  - 💖 Romance (Rose-Red)
  - 📘 History (Blue-Indigo)
  - 🧠 Philosophy (Teal-Cyan)
  - 🗺️ Adventure (Green-Emerald)
  - 🎭 Drama (Violet-Purple)
  - 📝 Biography (Yellow-Amber)
  - ⚖️ Political (Red-Rose)

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or create the project:**
```bash
mkdir book-finder-app
cd book-finder-app
```

2. **Copy all project files to your directory**

3. **Install dependencies:**
```bash
npm install
```

4. **Start development server:**
```bash
npm run dev
```

5. **Open your browser:**
Navigate to `http://localhost:5173`

## 📁 Project Structure

```
book-finder-app/
├── public/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── README.md           # This file
```

## 🛠️ Built With

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Local Storage API** - Data persistence

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎯 Key Components

### Book Data
The application includes 24 curated books spanning various genres perfect for college students.

### State Management
All application state is managed using React hooks:
- `useState` for local component state
- `useEffect` for side effects and localStorage integration

### Data Persistence
All user data is stored in browser's localStorage:
- Favorites
- Reading statuses
- Ratings
- Notes
- Search history
- Recently viewed
- Theme preference

## 🌟 Usage Guide

### Searching for Books
1. Use the search bar to find books by title or author
2. Toggle between "Title" and "Author" search modes
3. Apply filters for year or language if needed
4. Press Enter or click "Search"

### Managing Your Reading List
1. Click the star icon on any book to add to favorites
2. Click on a book card to view details
3. Set reading status (Want/Reading/Done)
4. Rate books with 1-5 stars
5. Add personal notes

### Viewing Statistics
1. Click the bar chart icon in the header
2. View total books, pages, and reading progress

### Exporting Data
1. Click the download icon when you have favorites
2. Downloads a JSON file with all your book data

## 🎨 Customization

### Adding More Books
Edit `src/App.jsx` and add to the `BOOKS` array:

```javascript
{
  key: '25',
  title: 'Your Book Title',
  author_name: ['Author Name'],
  first_publish_year: 2024,
  language: ['eng'],
  cover_i: null,
  subject: ['Genre'],
  number_of_pages_median: 300
}
```

### Changing Theme Colors
Edit `tailwind.config.js` to customize the color palette.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and add your own features!

## 📧 Support

For issues or questions, please open an issue in the repository.

## 🎓 Perfect For

- College students tracking reading assignments
- Book clubs organizing reading lists
- Personal reading goal tracking
- Literature course management

---

**Built with ❤️ for book lovers everywhere** 📚✨