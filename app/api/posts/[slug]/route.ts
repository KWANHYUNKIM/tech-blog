import { NextRequest, NextResponse } from 'next/server'
import { readLocalFile, getPostPath, updateLocalFile, deleteLocalFile } from '@/lib/local-fs'
import { SESSION_KEY } from '@/lib/auth'
import matter from 'gray-matter'

// GET: 특정 포스트 가져오기
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const filePath = getPostPath(params.slug)
    const content = readLocalFile(filePath)

    if (!content) {
      return NextResponse.json({ error: '포스트를 찾을 수 없습니다.' }, { status: 404 })
    }

    const { data, content: body } = matter(content)

    return NextResponse.json({
      slug: params.slug,
      title: data.title || params.slug,
      date: data.date || new Date().toISOString(),
      excerpt: data.excerpt || '',
      tags: data.tags || [],
      content: body,
    })
  } catch (error) {
    console.error('Error fetching post:', error)
    return NextResponse.json(
      { error: '포스트를 가져오는 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// PUT: 포스트 수정
export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  // 인증 확인
  const isAuthenticated = request.cookies.get(SESSION_KEY)?.value === 'true'
  if (!isAuthenticated) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  try {
    const { title, date, excerpt, tags, content } = await request.json()

    if (!title || !content) {
      return NextResponse.json(
        { error: 'title, content는 필수입니다.' },
        { status: 400 }
      )
    }

    // Front matter 생성 (YAML 이스케이프 처리)
    const escapeYaml = (str: string): string => {
      if (!str) return ''
      if (str.includes(':') || str.includes("'") || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '\\"')}"`
      }
      return str
    }

    const frontMatter = `---
title: ${escapeYaml(title)}
date: ${date || new Date().toISOString().split('T')[0]}
excerpt: ${escapeYaml(excerpt || '')}
tags:
${tags && tags.length > 0 ? tags.map((tag: string) => `  - ${escapeYaml(tag)}`).join('\n') : '  - '}
---

${content}`

    const filePath = getPostPath(params.slug)
    updateLocalFile(filePath, frontMatter)

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error updating post:', error)
    if (error.message === 'File not found') {
      return NextResponse.json(
        { error: '포스트를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: '포스트 수정 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// DELETE: 포스트 삭제
export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  // 인증 확인
  const isAuthenticated = request.cookies.get(SESSION_KEY)?.value === 'true'
  if (!isAuthenticated) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  try {
    const filePath = getPostPath(params.slug)
    deleteLocalFile(filePath)

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error deleting post:', error)
    if (error.message === 'File not found') {
      return NextResponse.json(
        { error: '포스트를 찾을 수 없습니다.' },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: '포스트 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
