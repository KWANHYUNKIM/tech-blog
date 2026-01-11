import { NextRequest, NextResponse } from 'next/server'
import { getPosts } from '@/lib/posts'
import { SESSION_KEY } from '@/lib/auth'
import { listLocalPosts } from '@/lib/local-fs'

// GET: 포스트 목록
export async function GET() {
  try {
    // 로컬에서 포스트 목록 가져오기
    const posts = getPosts()

    const postList = posts.map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      excerpt: post.excerpt || '',
      tags: post.tags || [],
    }))

    return NextResponse.json(postList)
  } catch (error) {
    console.error('Error fetching posts:', error)
    return NextResponse.json(
      { error: '포스트 목록을 가져오는 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// POST: 새 포스트 생성
export async function POST(request: NextRequest) {
  // 인증 확인
  const isAuthenticated = request.cookies.get(SESSION_KEY)?.value === 'true'
  if (!isAuthenticated) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 })
  }

  try {
    const { slug, title, date, excerpt, tags, content } = await request.json()

    // 제목 검증 강화
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return NextResponse.json(
        { error: '제목을 입력해주세요.' },
        { status: 400 }
      )
    }

    // 제목이 특수문자만 있는지 확인
    const titleWithoutSpaces = title.replace(/\s/g, '')
    if (titleWithoutSpaces.length === 0 || /^[,\-_.]+$/.test(titleWithoutSpaces)) {
      return NextResponse.json(
        { error: '유효한 제목을 입력해주세요. (특수문자만으로는 제목을 만들 수 없습니다)' },
        { status: 400 }
      )
    }

    if (!content || typeof content !== 'string' || content.trim() === '') {
      return NextResponse.json(
        { error: '내용을 입력해주세요.' },
        { status: 400 }
      )
    }

    // slug 생성 및 검증 강화
    let finalSlug = slug && typeof slug === 'string' ? slug.trim() : ''
    
    if (!finalSlug || finalSlug === '') {
      // 제목에서 slug 자동 생성
      finalSlug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9가-힣\s-]/g, '') // 특수문자 제거
        .replace(/\s+/g, '-') // 공백을 하이픈으로
        .replace(/-+/g, '-') // 연속된 하이픈 제거
        .replace(/^-+|-+$/g, '') // 앞뒤 하이픈 제거
    }

    // slug 최종 검증
    if (!finalSlug || finalSlug.length === 0 || /^[,\-_.]+$/.test(finalSlug)) {
      return NextResponse.json(
        { error: '유효한 slug를 생성할 수 없습니다. 제목을 확인하거나 slug를 직접 입력해주세요.' },
        { status: 400 }
      )
    }

    // slug에 허용되지 않는 문자 제거
    finalSlug = finalSlug.replace(/[^a-z0-9가-힣-]/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '')
    
    if (finalSlug.length === 0) {
      return NextResponse.json(
        { error: '유효한 slug를 생성할 수 없습니다. slug를 직접 입력해주세요.' },
        { status: 400 }
      )
    }

    // Front matter 생성 (YAML 이스케이프 처리)
    const escapeYaml = (str: string): string => {
      if (!str) return ''
      // YAML에서 특수문자가 있는 경우 따옴표로 감싸기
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

    // 로컬 파일 시스템에 저장
    const { createLocalFile, getPostPath } = await import('@/lib/local-fs')
    const filePath = getPostPath(finalSlug)

    // 파일이 이미 존재하는지 확인
    const { readLocalFile } = await import('@/lib/local-fs')
    if (readLocalFile(filePath)) {
      return NextResponse.json(
        { error: '이미 존재하는 포스트입니다.' },
        { status: 409 }
      )
    }

    createLocalFile(filePath, frontMatter)

    return NextResponse.json({ success: true, slug: finalSlug })
  } catch (error: any) {
    console.error('Error creating post:', error)
    
    if (error.message === 'File already exists') {
      return NextResponse.json(
        { error: '이미 존재하는 포스트입니다.' },
        { status: 409 }
      )
    }
    
    return NextResponse.json(
      { 
        error: '포스트 생성 중 오류가 발생했습니다.',
        details: error.message || '알 수 없는 오류'
      },
      { status: 500 }
    )
  }
}
