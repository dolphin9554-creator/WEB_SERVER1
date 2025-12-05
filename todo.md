# 게임 커뮤니티 홈페이지 개발 계획

## 주요 기능
1. 홈페이지 (게임 뉴스, 인기 게시글)
2. 로그인/회원가입 기능 (localStorage 기반)
3. 게시판 (자유게시판, 공략게시판)
4. 사용자 프로필
5. 반응형 디자인

## 개발할 파일들
1. `src/pages/Home.tsx` - 메인 홈페이지
2. `src/pages/Login.tsx` - 로그인 페이지
3. `src/pages/Register.tsx` - 회원가입 페이지
4. `src/pages/Board.tsx` - 게시판 페이지
5. `src/pages/Profile.tsx` - 프로필 페이지
6. `src/components/Header.tsx` - 헤더 컴포넌트
7. `src/components/GameCard.tsx` - 게임 카드 컴포넌트
8. `src/hooks/useAuth.tsx` - 인증 관련 훅

## 기술 스택
- React + TypeScript
- shadcn/ui 컴포넌트
- Tailwind CSS
- React Router
- localStorage (사용자 데이터 저장)