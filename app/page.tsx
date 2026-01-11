import Link from 'next/link'
import { getPosts } from '@/lib/posts'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

export default async function Home() {
  const posts = getPosts()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            기술 블로그
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            개발 경험과 기술을 공유합니다
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border-b border-gray-200 dark:border-gray-800 pb-8 last:border-0"
            >
              <Link
                href={`/posts/${post.slug}`}
                className="block hover:opacity-80 transition-opacity"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
                  <time>
                    {format(new Date(post.date), 'yyyy년 MM월 dd일', {
                      locale: ko,
                    })}
                  </time>
                  {post.tags && (
                    <div className="flex gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400">
              아직 작성된 글이 없습니다.
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
              posts 폴더에 마크다운 파일을 추가하세요.
            </p>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© 2025 기술 블로그. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
