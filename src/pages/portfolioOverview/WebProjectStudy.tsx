import { selectedProjects } from '../../data/overviewStories'
import { Award, OverviewSlide, ProjectContributions, Tags } from './OverviewSlide'

const [, , projectree, dit, sangchu] = selectedProjects

const studies = {
  projectree: {
    project: projectree,
    title: '회의에서 다음 작업까지',
    summary: '회의의 아이디어·기록·피드백을 다음 작업으로 연결하는 협업 서비스.',
    contributions: ['프로젝트 생성·검색', '권한·초대 화면 연동', '회의록·댓글·피드백 UI'],
    cases: [
      {
        title: '화면을 옮길 때마다 목록을 다시 요청',
        cause: '홈과 목록, 마이페이지에서 같은 데이터를 각각 조회해 로딩과 API 호출이 반복됐습니다.',
        fix: '페이지·검색 조건별로 진행 중인 Promise를 공유했습니다. 캐시 버전을 검사해 생성·수정·로그아웃 전에 시작된 응답의 재저장을 막았습니다.',
      },
      {
        title: '서버 세션이 만료돼도 남아 있는 로그인 상태',
        cause: '세션 쿠키가 만료된 뒤에도 Zustand에 사용자 상태가 남았습니다. 화면 진입마다 검증하자 로그인 콜백과도 충돌했습니다.',
        fix: '공통 API 요청에서 401을 감지해 보호 화면의 인증 상태를 정리했습니다. 재로그인 뒤 검증된 내부 경로로 복귀하도록 연결했습니다.',
      },
    ],
    stack: ['React', 'TypeScript', 'Zustand', 'SSE'],
  },
  dit: {
    project: dit,
    title: '아이디어를 구체적인 기획으로',
    summary: '개발 성향과 경험에 맞춰 프로젝트와 기획 초안을 제안하는 추천 서비스.',
    contributions: ['추천 조건 선택·자유 입력', '추천 이유·상세 기획 UI', '프로젝트 저장 흐름 구현'],
    cases: [
      {
        title: 'AI 응답 형식이 달라 추천 카드가 깨짐',
        cause: '자연어 응답에서 제목과 추천 이유가 누락되거나 상세 기획 항목이 달라졌습니다.',
        fix: '카드 필드와 상세 기획을 JSON 계약으로 정의했습니다. Django에서 파싱이 실패하면 일반 메시지로, 시간 초과가 나면 재시도 안내로 처리했습니다.',
      },
      {
        title: '이동하면 추천이 사라지고 프로필을 바꾸면 남음',
        cause: '페이지를 벗어나면 추천 맥락이 끊겼고, 오래된 결과를 보존하면 현재 프로필 기준처럼 보일 수 있었습니다.',
        fix: '대화와 추천 결과를 탭 세션에 저장하고 복원했습니다. 추천 당시 DBTI와 프로필을 비교해 추천 근거가 달라졌을 때 초기화했습니다.',
      },
    ],
    stack: ['Vue 3', 'Django REST', 'Pinia', 'OpenAI 연동'],
  },
  sangchu: {
    project: sangchu,
    title: '상권 비교에서 예상 월세까지',
    summary: '부산 구별 상권 비교와 매물 조건 기반 월세 예측 서비스.',
    contributions: ['구별 집객시설 데이터 가공', 'Highcharts 시각화', '월세 예측 모델·Django API 연동'],
    cases: [
      {
        title: '한 지역만 반환돼 구별 비교가 불가능',
        cause: '집객시설 API가 강서구만 반환했고, 차트의 지역과 수치가 같은 순서로 대응하는 구조가 필요했습니다.',
        fix: '전체 구를 조회하고 지역명 배열과 숫자 시리즈를 같은 순서로 반환했습니다. Highcharts에서 이 응답으로 구별 데이터를 비교할 수 있게 했습니다.',
      },
      {
        title: '모델 입력값과 매물 입력 항목 사이의 차이',
        cause: '테스트 코드에 있던 모델을 웹으로 연결하려면 사용자가 아는 매물 조건과 모델이 기대하는 순서를 맞춰야 했습니다.',
        fix: '보증금·면적 등 여섯 조건을 서버에서 숫자로 변환하고 모델 학습 순서에 맞췄습니다. 예측값과 오류를 JSON으로 돌려 같은 화면에 표시했습니다.',
      },
    ],
    stack: ['Python', 'Django', 'Pandas', 'scikit-learn'],
  },
}

export default function WebProjectStudy({ name }: { name: keyof typeof studies }) {
  const { project, title, summary, contributions, cases, stack } = studies[name]

  return (
    <OverviewSlide
      number={project.page}
      label={project.title}
      className={`overview-web-study overview-web-study--${name}`}
    >
      <div className="overview-web-summary">
        <div className="overview-web-summary-copy">
          <p className="overview-web-meta">
            {project.role} <span>{project.period}</span> {project.awarded && <Award />}
          </p>
          <h2>{title}</h2>
          <p>{summary}</p>
          <Tags values={stack} />
        </div>
        <figure className="overview-web-poster">
          <img src={project.cover} alt={`${project.title} 프로젝트 표지`} loading="eager" />
        </figure>
      </div>
      <ProjectContributions className="overview-web-contribution" items={contributions} />
      <section aria-labelledby={`${name}-troubleshooting`}>
        <h3 className="overview-troubleshooting-heading" id={`${name}-troubleshooting`}>트러블슈팅</h3>
        <div className="overview-web-story">
          {cases.map(({ title: caseTitle, cause, fix }, index) => (
            <section key={caseTitle}>
              <span className="overview-troubleshooting-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h4>{caseTitle}</h4>
              <dl className="overview-web-case">
                <div><dt>원인</dt><dd>{cause}</dd></div>
                <div><dt>해결</dt><dd>{fix}</dd></div>
              </dl>
            </section>
          ))}
        </div>
      </section>
    </OverviewSlide>
  )
}
