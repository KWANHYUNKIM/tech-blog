import { Octokit } from '@octokit/rest'

// GitHub Token 확인
if (!process.env.GITHUB_TOKEN) {
  console.warn('⚠️ GITHUB_TOKEN 환경 변수가 설정되지 않았습니다!')
  console.warn('   .env.local 파일에 GITHUB_TOKEN을 추가하세요.')
}

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
})

const OWNER = process.env.GITHUB_OWNER || 'KWANHYUNKIM'
const REPO = process.env.GITHUB_REPO || 'tech-blog'
const BRANCH = process.env.GITHUB_BRANCH || 'main'
const POSTS_PATH = 'posts'

// Base64 인코딩/디코딩 헬퍼
function encodeBase64(content: string): string {
  return Buffer.from(content, 'utf-8').toString('base64')
}

function decodeBase64(content: string): string {
  return Buffer.from(content, 'base64').toString('utf-8')
}

// 파일 내용 가져오기
export async function getFileContent(filePath: string): Promise<string | null> {
  try {
    const response = await octokit.repos.getContent({
      owner: OWNER,
      repo: REPO,
      path: filePath,
      ref: BRANCH,
    })

    if ('content' in response.data && response.data.type === 'file') {
      return decodeBase64(response.data.content.replace(/\n/g, ''))
    }
    return null
  } catch (error: any) {
    if (error.status === 404) {
      return null
    }
    throw error
  }
}

// 저장소 존재 여부 확인
export async function checkRepository(): Promise<boolean> {
  try {
    await octokit.repos.get({
      owner: OWNER,
      repo: REPO,
    })
    return true
  } catch (error: any) {
    if (error.status === 404) {
      return false
    }
    throw error
  }
}

// 파일 생성
export async function createFile(
  filePath: string,
  content: string,
  message: string
): Promise<void> {
  // 저장소 존재 여부 확인
  const repoExists = await checkRepository()
  if (!repoExists) {
    throw new Error(`저장소를 찾을 수 없습니다: ${OWNER}/${REPO}`)
  }

  const encodedContent = encodeBase64(content)

  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER,
    repo: REPO,
    path: filePath,
    message: message,
    content: encodedContent,
    branch: BRANCH,
  })
}

// 파일 수정
export async function updateFile(
  filePath: string,
  content: string,
  message: string
): Promise<void> {
  // 기존 파일의 SHA 가져오기
  const existingFile = await octokit.repos.getContent({
    owner: OWNER,
    repo: REPO,
    path: filePath,
    ref: BRANCH,
  })

  if (!('sha' in existingFile.data)) {
    throw new Error('File not found')
  }

  const encodedContent = encodeBase64(content)

  await octokit.repos.createOrUpdateFileContents({
    owner: OWNER,
    repo: REPO,
    path: filePath,
    message: message,
    content: encodedContent,
    sha: existingFile.data.sha,
    branch: BRANCH,
  })
}

// 파일 삭제
export async function deleteFile(filePath: string, message: string): Promise<void> {
  const existingFile = await octokit.repos.getContent({
    owner: OWNER,
    repo: REPO,
    path: filePath,
    ref: BRANCH,
  })

  if (!('sha' in existingFile.data)) {
    throw new Error('File not found')
  }

  await octokit.repos.deleteFile({
    owner: OWNER,
    repo: REPO,
    path: filePath,
    message: message,
    sha: existingFile.data.sha,
    branch: BRANCH,
  })
}

// posts 폴더의 모든 파일 목록 가져오기
export async function listPosts(): Promise<string[]> {
  try {
    const response = await octokit.repos.getContent({
      owner: OWNER,
      repo: REPO,
      path: POSTS_PATH,
      ref: BRANCH,
    })

    if (Array.isArray(response.data)) {
      return response.data
        .filter((item) => item.type === 'file' && item.name.endsWith('.md'))
        .map((item) => item.name.replace('.md', ''))
    }
    return []
  } catch (error: any) {
    if (error.status === 404) {
      return []
    }
    throw error
  }
}

// 포스트 파일 경로 생성
export function getPostPath(slug: string): string {
  return `${POSTS_PATH}/${slug}.md`
}
