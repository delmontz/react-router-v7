import { BrowserRouter, Routes, Route, Link } from 'react-router';
import { DemoPage } from './pages/DemoPage';
import { PostsPage } from './pages/PostsPage';

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-bg-secondary border-b border-border sticky top-0 z-50 backdrop-blur-lg px-6 py-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-semibold text-text-primary hover:text-accent transition-colors"
          >
            <span className="text-2xl">⚡</span>
            React Router v7 + MSW
          </Link>
          <div className="flex gap-4">
            <Link
              to="/"
              className="text-text-secondary px-4 py-2 rounded-lg hover:text-text-primary hover:bg-bg-tertiary transition-all"
            >
              デモ
            </Link>
            <Link
              to="/posts"
              className="text-text-secondary px-4 py-2 rounded-lg hover:text-text-primary hover:bg-bg-tertiary transition-all"
            >
              投稿一覧
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <Routes>
          <Route path="/" element={<DemoPage />} />
          <Route path="/posts" element={<PostsPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-bg-secondary border-t border-border py-6 text-center text-text-muted text-sm">
        <p>Built with React Router v7 + axios + MSW</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
