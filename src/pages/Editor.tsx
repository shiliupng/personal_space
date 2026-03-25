import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usePosts } from '../contexts/PostContext'
import { AuthorType } from '../types'
import MarkdownRenderer from '../components/Posts/MarkdownRenderer'
import './Editor.css'

export default function Editor() {
  const { authorType } = useParams<{ authorType: string }>()
  const navigate = useNavigate()
  const { addPost } = usePosts()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  const isLord = authorType === 'lord'
  const borderColor = isLord ? '#FFB74D' : '#26C6DA'
  const pageTitle = isLord ? '发布新帖子' : '记录新日志'
  const author: AuthorType = isLord ? 'lord' : 'butler'

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      alert('请填写标题和内容')
      return
    }

    const tagList = tags.split(',').map(t => t.trim()).filter(t => t)

    addPost({
      author,
      title: title.trim(),
      content: content.trim(),
      tags: tagList,
    })

    const redirectPath = isLord ? '/continent/green' : '/continent/ocean'
    navigate(redirectPath)
  }

  const handleBack = () => {
    navigate(-1)
  }

  return (
    <div className="editor-page page-enter">
      <header className="editor-header" style={{ borderLeftColor: borderColor }}>
        <button onClick={handleBack} className="back-btn">← 返回</button>
        <h1>{pageTitle}</h1>
        <p className="editor-hint">支持 Markdown 格式书写</p>
      </header>

      <main className="editor-main">
        <div className="editor-form cartoon-border cartoon-shadow">
          <div className="form-group">
            <label htmlFor="title">标题</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="输入文章标题..."
              className="title-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tags">标签（用逗号分隔）</label>
            <input
              id="tags"
              type="text"
              value={tags}
              onChange={e => setTags(e.target.value)}
              placeholder="例如: 分享, 教程, 日常"
              className="tags-input"
            />
          </div>

          <div className="form-group">
            <div className="content-label">
              <label htmlFor="content">内容</label>
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="preview-toggle"
              >
                {showPreview ? '编辑' : '预览'}
              </button>
            </div>

            {showPreview ? (
              <div className="content-preview">
                {content ? (
                  <MarkdownRenderer content={content} />
                ) : (
                  <p className="preview-empty">预览区域</p>
                )}
              </div>
            ) : (
              <textarea
                id="content"
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="在这里书写内容... 支持 Markdown 格式"
                className="content-textarea"
              />
            )}
          </div>

          <div className="form-actions">
            <button
              onClick={handleSubmit}
              className="submit-btn"
              style={{ backgroundColor: borderColor }}
            >
              {isLord ? '发布帖子' : '记录日志'}
            </button>
          </div>
        </div>

        <div className="markdown-hint">
          <h3>📝 Markdown 语法提示</h3>
          <ul>
            <li><code># 标题1</code> - 一级标题</li>
            <li><code>## 标题2</code> - 二级标题</li>
            <li><code>**粗体**</code> - <strong>粗体</strong></li>
            <li><code>*斜体*</code> - <em>斜体</em></li>
            <li><code>`代码`</code> - 行内代码</li>
            <li><code>```代码块```</code> - 多行代码</li>
            <li><code>- 列表项</code> - 无序列表</li>
            <li><code>{'>'} 引用</code> - 引用块</li>
          </ul>
        </div>
      </main>
    </div>
  )
}