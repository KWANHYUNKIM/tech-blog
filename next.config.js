/** @type {import('next').NextConfig} */
// GitHub Pages 배포를 위한 설정
// 저장소 이름이 username.github.io인 경우 basePath를 빈 문자열로 설정
// 그 외의 경우 저장소 이름을 basePath로 사용
const repositoryName = process.env.GITHUB_REPOSITORY_NAME || 'tech-blog'
const isRootDomain = repositoryName.endsWith('.github.io')

// 개발 환경에서는 API Routes와 Middleware를 사용하기 위해 export 비활성화
// 프로덕션 빌드 시에만 export 사용
// GitHub Actions에서 빌드할 때만 export 사용
const isProduction = process.env.NODE_ENV === 'production'
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true'
const shouldExport = isProduction && isGitHubActions

const nextConfig = {
  // 개발 환경에서는 export 사용 안 함 (API Routes, Middleware 사용 가능)
  ...(shouldExport && { output: 'export' }),
  images: {
    unoptimized: true,
  },
  // username.github.io인 경우 basePath 없음, 그 외에는 저장소 이름 사용
  basePath: isProduction && !isRootDomain ? `/${repositoryName}` : '',
  assetPrefix: isProduction && !isRootDomain ? `/${repositoryName}` : '',
  trailingSlash: true,
}

module.exports = nextConfig
