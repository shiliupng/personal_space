import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Post, AuthorType } from '../types'

interface PostContextType {
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => void;
  getPostsByAuthor: (author: AuthorType) => Post[];
  getPostById: (id: string) => Post | undefined;
  deletePost: (id: string) => void;
}

const PostContext = createContext<PostContextType | undefined>(undefined)

const STORAGE_KEY = 'planet-web-posts'

const initialPosts: Post[] = [
  {
    id: '1',
    author: 'lord',
    title: '欢迎来到我的星球！',
    content: `# 欢迎来到球长的星球 🌍

这是一个属于我的小天地，欢迎每一位访客的到来！

## 关于这个星球

- 🌟 这里是球长的私人领地
- 🏠 中央大陆是我的主页
- 🌿 绿野大陆存放着我的文章
- 🌊 海洋大陆是管家的工作日志
- ✨ 星空大陆则是友链和留言板

## 洛克王国的回忆

小时候玩洛克王国，总是被那些可爱的宠物和奇幻的世界所吸引。

\`\`\`
这次重建星球，希望能找回那份童年的快乐！
\`\`\`

> 愿每一位访客都能在这里找到属于自己的快乐~ 🐾`,
    tags: ['欢迎', '介绍'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    author: 'butler',
    title: '管家日志#001 - 星球开张第一天',
    content: `🦀 **蟹蟹报到！**

今天是星球开张的第一天，作为管家，我要好好记录一下~

## 工作日志

1. 迎接了第一批访客 ✨
2. 帮球长整理了绿野大陆的文件
3. 给星球的小花浇了水 🌸

## 蟹蟹的心情

今天有好多小朋友来参观，蟹蟹好开心呀！虽然有点害羞，但是看到大家开心的笑容，蟹蟹也觉得幸福呢！💕

下次要记得给大家表演一个可爱的舞蹈~`,
    tags: ['日志', '日常'],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    author: 'lord',
    title: '如何建造自己的小星球',
    content: `# 建造星球心得 🪐

最近有不少小伙伴问我怎么创建自己的星球，今天就来分享一下！

## 第一步：构思

首先要想好自己的星球是什么风格的：
- 🌈 卡通可爱风
- 🌌 科幻未来风
- 🍃 自然生态风

## 第二步：规划大陆

每个星球都需要有不同的区域，比如：
- 主页区域
- 博客区域
- 工具区域
- 社交区域

## 第三步：动手实现

使用 React + TypeScript + Tailwind CSS 可以快速搭建出漂亮的卡通风格网站！

\`\`\`typescript
const planet = {
  name: '我的星球',
  continents: 4,
  owner: '球长'
}
\`\`\`

## 小贴士

> 不要追求完美，先做出来再慢慢优化！

希望这篇教程对大家有帮助~ 🌟`,
    tags: ['教程', '分享'],
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
]

export function PostProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
    return initialPosts
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
  }, [posts])

  const addPost = (postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newPost: Post = {
      ...postData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setPosts(prev => [newPost, ...prev])
  }

  const getPostsByAuthor = (author: AuthorType) => {
    return posts.filter(post => post.author === author)
  }

  const getPostById = (id: string) => {
    return posts.find(post => post.id === id)
  }

  const deletePost = (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id))
  }

  return (
    <PostContext.Provider value={{ posts, addPost, getPostsByAuthor, getPostById, deletePost }}>
      {children}
    </PostContext.Provider>
  )
}

export function usePosts() {
  const context = useContext(PostContext)
  if (!context) {
    throw new Error('usePosts must be used within PostProvider')
  }
  return context
}