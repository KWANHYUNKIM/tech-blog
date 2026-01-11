import bcrypt from 'bcryptjs'

// 환경 변수에서 관리자 비밀번호 가져오기
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || ''

// 비밀번호 해시 생성 (초기 설정용)
export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10)
}

// 비밀번호 검증
export function verifyPassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash)
}

// 관리자 비밀번호 검증
export function verifyAdminPassword(password: string): boolean {
  if (!ADMIN_PASSWORD_HASH) {
    // 환경 변수가 없으면 에러
    console.error('❌ ADMIN_PASSWORD_HASH 환경 변수가 설정되지 않았습니다!')
    console.error('   .env.local 파일에 ADMIN_PASSWORD_HASH를 추가하세요.')
    return false
  }
  return verifyPassword(password, ADMIN_PASSWORD_HASH)
}

// 세션 키 (간단한 인증을 위해 사용)
export const SESSION_KEY = 'admin_authenticated'
