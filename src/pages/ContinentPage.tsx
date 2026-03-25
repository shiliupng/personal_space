import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePosts } from '../contexts/PostContext'
import { getContinentById } from '../data/continents'
import PostCard from '../components/Posts/PostCard'
import './ContinentPage.css'

export default function ContinentPage() {
  const { continentId } = useParams<{ continentId: string }>()
  const navigate = useNavigate()
  const { getPostsByAuthor } = usePosts()
  const continent = continentId ? getContinentById(continentId) : undefined

  const lordPosts = getPostsByAuthor('lord')
  const butlerPosts = getPostsByAuthor('butler')

  const handleBack = () => {
    navigate('/')
  }

  if (!continent) {
    return (
      <div className="continent-page">
        <div className="error-state">
          <p>找不到这片大陆...</p>
          <button onClick={handleBack} className="back-btn">返回星球</button>
        </div>
      </div>
    )
  }

  const showLordPosts = continentId === 'center' || continentId === 'green'
  const showButlerPosts = continentId === 'ocean'

  return (
    <div className="continent-page page-enter">
      <header className="continent-header" style={{ borderColor: continent.color }}>
        <button onClick={handleBack} className="back-btn">🏠 返回星球</button>
        <div className="continent-title" style={{ backgroundColor: continent.color }}>
          <span className="continent-icon">{continent.icon}</span>
          <h1>{continent.name}</h1>
        </div>
        <p className="continent-desc">{continent.description}</p>
      </header>

      <main className="continent-main">
        {continentId === 'center' && (
          <section className="about-section">
            <div className="about-card cartoon-border cartoon-shadow">
              <h2>👑 关于球长</h2>
              <p>欢迎来到我的私人星球！这是一个充满奇幻色彩的小天地，灵感来自童年时玩的洛克王国。</p>
              <p>在这里，你可以看到我分享的各种文章、日记和想法。如果你喜欢我打造的这个空间，欢迎常来坐坐~</p>
              <div className="about-badges">
                <span className="badge">🌟 星球领主</span>
                <span className="badge">🎮 洛克王国爱好者</span>
                <span className="badge">🦀 蟹蟹的主人</span>
              </div>
            </div>
          </section>
        )}

        {continentId === 'star' && (
          <section className="guestbook-section">
            <div className="guestbook-card cartoon-border cartoon-shadow">
              <h2>✨ 留言板</h2>
              <p>欢迎留下你的足迹！</p>
              <div className="guestbook-placeholder">
                <p>留言功能开发中...</p>
                <p>敬请期待！</p>
              </div>
            </div>
          </section>
        )}

        {showLordPosts && (
          <section className="posts-section">
            <div className="section-header">
              <h2>📝 球长的帖子</h2>
              <Link to="/editor/lord" className="add-post-btn" style={{ backgroundColor: '#FFB74D' }}>
                发布新帖子
              </Link>
            </div>
            {lordPosts.length > 0 ? (
              <div className="posts-grid">
                {lordPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <p className="empty-state">还没有帖子，快来发布第一篇吧！</p>
            )}
          </section>
        )}

        {showButlerPosts && (
          <section className="posts-section">
            <div className="section-header">
              <h2>🦀 管家的日志</h2>
              <Link to="/editor/butler" className="add-post-btn" style={{ backgroundColor: '#26C6DA' }}>
                记录新日志
              </Link>
            </div>
            {butlerPosts.length > 0 ? (
              <div className="posts-grid">
                {butlerPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <p className="empty-state">管家还没写日志呢~</p>
            )}
          </section>
        )}
      </main>
    </div>
  )
}