import fs from 'fs'
import path from 'path'

const postsDirectory = path.join(process.cwd(), 'posts')

// posts 디렉토리 존재 확인 및 생성
function ensurePostsDirectory() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true })
  }
}

// 파일 생성 (로컬)
export function createLocalFile(
  filePath: string,
  content: string
): void {
  ensurePostsDirectory()
  
  const fullPath = path.join(postsDirectory, filePath)
  const dir = path.dirname(fullPath)
  
  // 디렉토리가 없으면 생성
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  
  // 파일 쓰기
  fs.writeFileSync(fullPath, content, 'utf-8')
}

// 파일 수정 (로컬)
export function updateLocalFile(
  filePath: string,
  content: string
): void {
  const fullPath = path.join(postsDirectory, filePath)
  
  if (!fs.existsSync(fullPath)) {
    throw new Error('File not found')
  }
  
  fs.writeFileSync(fullPath, content, 'utf-8')
}

// 파일 삭제 (로컬)
export function deleteLocalFile(filePath: string): void {
  const fullPath = path.join(postsDirectory, filePath)
  
  if (!fs.existsSync(fullPath)) {
    throw new Error('File not found')
  }
  
  fs.unlinkSync(fullPath)
}

// 파일 읽기 (로컬)
export function readLocalFile(filePath: string): string | null {
  const fullPath = path.join(postsDirectory, filePath)
  
  if (!fs.existsSync(fullPath)) {
    return null
  }
  
  return fs.readFileSync(fullPath, 'utf-8')
}

// 포스트 파일 경로 생성
export function getPostPath(slug: string): string {
  return `${slug}.md`
}

// 로컬 포스트 목록 가져오기
export function listLocalPosts(): string[] {
  ensurePostsDirectory()
  
  if (!fs.existsSync(postsDirectory)) {
    return []
  }
  
  const fileNames = fs.readdirSync(postsDirectory)
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => fileName.replace(/\.md$/, ''))
}
