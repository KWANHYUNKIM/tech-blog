'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewPost() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    slug: '',
    title: '',
    date: new Date().toISOString().split('T')[0],
    excerpt: '',
    tags: '',
    content: '',
  })

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/check')
      const data = await response.json()
      if (!data.authenticated) {
        router.push('/admin/login')
      }
    } catch (error) {
      router.push('/admin/login')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // 제목 검증 강화
      const title = formData.title.trim()
      if (!title || title === '') {
        alert('제목을 입력해주세요.')
        setLoading(false)
        return
      }

      // 제목이 특수문자만 있는지 확인
      const titleWithoutSpaces = title.replace(/\s/g, '')
      if (titleWithoutSpaces.length === 0 || /^[,\-_.]+$/.test(titleWithoutSpaces)) {
        alert('유효한 제목을 입력해주세요. (특수문자만으로는 제목을 만들 수 없습니다)')
        setLoading(false)
        return
      }

      // slug 자동 생성 (제목 기반)
      let slug = formData.slug.trim()
      if (!slug) {
        slug = title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9가-힣\s-]/g, '') // 특수문자 제거
          .replace(/\s+/g, '-') // 공백을 하이픈으로
          .replace(/-+/g, '-') // 연속된 하이픈 제거
          .replace(/^-+|-+$/g, '') // 앞뒤 하이픈 제거
      }

      // slug 최종 검증
      if (!slug || slug.length === 0 || /^[,\-_.]+$/.test(slug)) {
        alert('유효한 slug를 생성할 수 없습니다. slug를 직접 입력해주세요.')
        setLoading(false)
        return
      }

      // slug 정리
      slug = slug.replace(/[^a-z0-9가-힣-]/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '')
      
      if (slug.length === 0) {
        alert('유효한 slug를 생성할 수 없습니다. slug를 직접 입력해주세요.')
        setLoading(false)
        return
      }

      const tags = formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0)

      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          slug,
          title: title,
          date: formData.date,
          excerpt: formData.excerpt,
          tags,
          content: formData.content,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert('포스트가 생성되었습니다!')
        router.push('/admin/posts')
      } else {
        const errorMsg = data.error || '포스트 생성 중 오류가 발생했습니다.'
        const details = data.details ? `\n\n상세: ${data.details}` : ''
        alert(errorMsg + details)
      }
    } catch (error) {
      alert('포스트 생성 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            새 포스트 작성
          </h1>
          <Link
            href="/admin/posts"
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
          >
            목록으로
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              제목 *
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              placeholder="포스트 제목"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Slug (URL 경로, 비워두면 제목 기반으로 자동 생성)
            </label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              placeholder="my-post-slug"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              날짜 *
            </label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              요약
            </label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              placeholder="포스트 요약 (메인 페이지에 표시됨)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              태그 (쉼표로 구분)
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              placeholder="Spring Boot, Java, 백엔드"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              내용 * (마크다운)
            </label>
            <textarea
              name="content"
              required
              value={formData.content}
              onChange={handleChange}
              rows={20}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white font-mono text-sm"
              placeholder="# 제목&#10;&#10;내용을 마크다운으로 작성하세요..."
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '생성 중...' : '포스트 생성'}
            </button>
            <Link
              href="/admin/posts"
              className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 text-center"
            >
              취소
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}
