# 기술 블로그

Next.js와 TypeScript로 만든 기술 블로그입니다.

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

## 📝 블로그 포스트 작성하기

### 간단한 방법

1. **`posts/` 폴더에 마크다운 파일 추가**
   ```bash
   cd posts
   # 새 파일 생성 (예: my-post.md)
   ```

2. **파일 내용 작성**
   ```markdown
   ---
   title: 포스트 제목
   date: 2025-01-15
   excerpt: 포스트 요약
   tags:
     - 태그1
     - 태그2
   ---

   # 포스트 내용

   여기에 마크다운으로 작성하세요.
   ```

3. **Git에 커밋 & Push**
   ```bash
   git add posts/my-post.md
   git commit -m "Add: 새 포스트 추가"
   git push origin main
   ```

4. **자동 배포 완료!** (1-2분 후)
   - GitHub Actions가 자동으로 빌드 & 배포
   - `https://KWANHYUNKIM.github.io`에서 확인

### 자세한 가이드

더 자세한 사용 방법은 **[HOW_TO_USE.md](./HOW_TO_USE.md)** 파일을 참고하세요.

## 🌐 GitHub Pages 배포

### 1. GitHub 저장소 생성

1. GitHub에서 새 저장소 생성 (예: `tech-blog`)
2. 저장소를 클론하고 코드를 push

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/KWANHYUNKIM/tech-blog.git
git push -u origin main
```

### 2. GitHub Pages 설정

1. GitHub 저장소 → **Settings** → **Pages**
2. **Source**를 **GitHub Actions**로 선택
3. `main` 브랜치에 push하면 자동으로 배포됩니다

### 3. 접속 URL

배포 완료 후 (약 1-2분 소요) 다음 URL로 접속:

**저장소 이름이 `KWANHYUNKIM.github.io`인 경우:**
```
https://KWANHYUNKIM.github.io
```

**저장소 이름이 `tech-blog`인 경우:**
```
https://KWANHYUNKIM.github.io/tech-blog
```

### 4. 자동 배포 확인

1. GitHub 저장소 → **Actions** 탭
2. "Deploy to GitHub Pages" 워크플로우 실행 확인
3. 초록색 체크 = 배포 완료!

## 🎨 커스터마이징

### 색상 테마 변경

`app/globals.css` 파일에서 색상을 변경할 수 있습니다.

### 레이아웃 수정

- 메인 페이지: `app/page.tsx`
- 포스트 페이지: `app/posts/[slug]/page.tsx`
- 레이아웃: `app/layout.tsx`

## 📦 기술 스택

- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 스타일링
- **gray-matter** - 마크다운 파싱
- **remark** - 마크다운 처리

## 🔒 보안 설정 (나만 수정 가능하게)

**추천 방법:** Public 저장소 + 협업자 없이 관리

1. 저장소는 **Public**으로 설정 (GitHub Pages 무료 사용)
2. **Settings → Collaborators**에서 아무도 추가하지 않음
3. 이렇게 하면 블로그는 누구나 볼 수 있지만, 코드 수정은 나만 가능!

자세한 내용은 **[SECURITY.md](./SECURITY.md)** 파일을 참고하세요.

## 🎛️ 웹에서 직접 관리하기 (관리자 페이지)

**인터넷에서 직접 포스트를 생성, 수정, 삭제할 수 있습니다!**

### 빠른 시작

1. **GitHub Personal Access Token 생성**
   - GitHub → Settings → Developer settings → Personal access tokens
   - `repo` 권한으로 토큰 생성

2. **환경 변수 설정**
   ```bash
   # .env.local 파일 생성
   GITHUB_TOKEN=your_token_here
   GITHUB_OWNER=KWANHYUNKIM
   GITHUB_REPO=tech-blog
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```

4. **관리자 페이지 접속**
   - http://localhost:3000/admin/login
   - 기본 비밀번호: `admin123` (환경 변수로 변경 가능)

### 기능

- ✅ **생성**: 새 포스트 작성
- ✅ **읽기**: 포스트 목록 및 상세 보기
- ✅ **수정**: 기존 포스트 수정
- ✅ **삭제**: 포스트 삭제

**자세한 설정 방법은 [ADMIN_SETUP.md](./ADMIN_SETUP.md) 파일을 참고하세요.**

## 📚 참고 자료

- [블로그 사용 가이드](./HOW_TO_USE.md) - 포스트 작성 방법
- [보안 설정 가이드](./SECURITY.md) - 나만 수정 가능하게 설정
- [배포 가이드](./DEPLOYMENT.md) - 상세한 배포 방법
- [Next.js 문서](https://nextjs.org/docs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [GitHub Pages 문서](https://docs.github.com/en/pages)
