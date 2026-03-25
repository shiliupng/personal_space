import { Routes, Route } from 'react-router-dom'
import { PostProvider } from './contexts/PostContext'
import Home from './pages/Home'
import ContinentPage from './pages/ContinentPage'
import PostDetail from './pages/PostDetail'
import Editor from './pages/Editor'

function App() {
  return (
    <PostProvider>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/continent/:continentId" element={<ContinentPage />} />
          <Route path="/post/:postId" element={<PostDetail />} />
          <Route path="/editor/:authorType" element={<Editor />} />
        </Routes>
      </div>
    </PostProvider>
  )
}

export default App