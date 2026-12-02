export const portfolioSections = [
  { title: '표지', group: 'COVER' },
  { title: '자기소개 · 경험과 연락처', group: 'ABOUT' },
  { title: '기획과 개발의 기준', group: 'APPROACH' },
  { title: '일하는 방식', group: 'PROCESS' },
  { title: '선택한 프로젝트', group: 'PROJECTS' },
  { title: 'Geomate · 서비스와 역할', group: 'GEOMATE' },
  { title: 'Geomate · 학습 흐름 설계', group: 'GEOMATE' },
  { title: 'Geomate · 필기 좌표 복원', group: 'GEOMATE' },
  { title: 'Geomate · 비동기 요청과 세션', group: 'GEOMATE' },
  { title: 'Dodam · 서비스와 역할', group: 'DODAM' },
  { title: 'Dodam · 판단을 돕는 화면', group: 'DODAM' },
  { title: 'Projectree · 협업과 데이터 흐름', group: 'PROJECTREE' },
  { title: 'Dit · AI 응답과 사용자 맥락', group: 'DIT' },
  { title: 'Sangchu · 분석 결과의 서비스화', group: 'SANGCHU' },
]

export const selectedProjects = [
  { title: 'Geomate', detail: '태블릿 도형 학습', role: '학생 UI/UX · API 연동 · 태블릿 QA', period: '2026.10 — 11', cover: '/images/projects/geomate/geomate-cover.png', page: 6, href: '#/projects/geomate', awarded: true },
  { title: 'Dodam', detail: '금융 목표 코칭', role: 'Frontend · UX 흐름 · API 연동', period: '2026.08 — 09', cover: '/images/projects/dodam/dodam-cover.jpg', page: 10, href: '#/projects/dodam', awarded: true },
  { title: 'Projectree', detail: '회의·프로젝트 협업', role: 'Frontend · 협업 흐름 · 캐시 설계', period: '2026.07 — 08', cover: '/images/projects/projectree/projectree-thumbnail.png', page: 12, href: '#/projects/projectree' },
  { title: 'Dit', detail: '개발 프로젝트 추천', role: 'Full-stack · 추천 UX · AI 연동', period: '2026.06', cover: '/images/projects/dit/dit-thumbnail.png', page: 13, href: '#/projects/dit' },
  { title: 'Sangchu', detail: '상권 분석·월세 예측', role: '데이터 구조화 · 모델 · Django 연동', period: '2023.11 — 12', cover: '/images/projects/sangchu/sangchu-thumbnail.png', page: 14, href: '#/projects/sangchu', awarded: true },
]

export const workingSteps = [
  { number: '01', title: '막히는 지점 찾기', work: '사용자가 멈춘 상황과 그다음에 하려던 행동을 먼저 살핍니다.' },
  { number: '02', title: '상태별 동작 정하기', work: '데이터가 아직 없거나 요청에 실패했을 때의 다음 행동을 정합니다.' },
  { number: '03', title: '구현 기준 맞추기', work: '화면을 옮겨도 이어져야 할 정보와, 다시 불러와야 할 정보를 구분합니다.' },
  { number: '04', title: '실제 환경에서 검증하기', work: '입력·저장·복귀를 실제 기기에서 확인하고 수정한 흐름을 다시 점검합니다.' },
]
