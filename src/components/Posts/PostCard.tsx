import { Link } from 'react-router-dom'
import { Post } from '../../types'
import './PostCard.css'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const isLord = post.author === 'lord'
  const borderColor = isLord ? '#FFB74D' : '#26C6DA'
  const authorLabel = isLord ? '👑 球长' : '🦀 管家'

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const previewContent = post.content.slice(0, 100) + (post.content.length > 100 ? '...' : '')

  return (
    <Link to={`/post/${post.id}`} className="post-card-link">
      <article
        className="post-card"
        style={{ borderColor }}
      >
        <header className="post-card-header">
          <span className="post-author" style={{ backgroundColor: borderColor, borderColor }}>
            {authorLabel}
          </span>
          <time className="post-date">{formatDate(post.createdAt)}</time>
        </header>

        <h3 className="post-title">{post.title}</h3>

        <p className="post-preview">{previewContent}</p>

        <div className="post-tags">
          {post.tags.map(tag => (
            <span key={tag} className="post-tag">#{tag}</span>
          ))}
        </div>
      </article>
    </Link>
  )
}