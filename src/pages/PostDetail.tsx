import { useParams, useNavigate } from 'react-router-dom'
import { usePosts } from '../contexts/PostContext'
import MarkdownRenderer from '../components/Posts/MarkdownRenderer'
import './PostDetail.css'

export default function PostDetail() {
  const { postId } = useParams<{ postId: string }>()
  const navigate = useNavigate()
  const { getPostById } = usePosts()

  const post = postId ? getPostById(postId) : undefined

  if (!post) {
    return (
      <div className="post-detail-page">
        <div className="error-state">
          <p>找不到这篇文章...</p>
          <button onClick={() => navigate(-1)} className="back-btn">返回</button>
        </div>
      </div>
    )
  }

  const isLord = post.author === 'lord'
  const borderColor = isLord ? '#FFB74D' : '#26C6DA'
  const authorLabel = isLord ? '👑 球长' : '🦀 管家'

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="post-detail-page page-enter">
      <header className="post-detail-header" style={{ borderLeftColor: borderColor }}>
        <button onClick={() => navigate(-1)} className="back-btn">← 返回</button>
        <div className="post-meta">
          <span className="post-author" style={{ backgroundColor: borderColor }}>
            {authorLabel}
          </span>
          <time className="post-date">{formatDate(post.createdAt)}</time>
        </div>
        <h1 className="post-title">{post.title}</h1>
        <div className="post-tags">
          {post.tags.map(tag => (
            <span key={tag} className="post-tag">#{tag}</span>
          ))}
        </div>
      </header>

      <main className="post-detail-main">
        <article className="post-content cartoon-border cartoon-shadow">
          <MarkdownRenderer content={post.content} />
        </article>
      </main>
    </div>
  )
}