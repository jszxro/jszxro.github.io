import { useEffect, useRef, useState } from 'react'
import { experience } from '../data/portfolio'
import { portfolioSections, selectedProjects, workingSteps } from '../data/overviewStories'
import { Award, OverviewSlide as Spread, ProjectContributions, ProjectScreens, ReaderIcon, Screen, Tags } from './portfolioOverview/OverviewSlide'
import WebProjectStudy from './portfolioOverview/WebProjectStudy'
import './PortfolioOverview.css'

const waitFor = (promise: Promise<unknown>, ms: number) => Promise.race([promise, new Promise(resolve => window.setTimeout(resolve, ms))])

export default function PortfolioOverview() {
  const [currentPage, setCurrentPage] = useState(1)
  const [printing, setPrinting] = useState(false)
  const [notice, setNotice] = useState('')
  const printingRef = useRef(false)
  const deckRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = '정서영_포트폴리오'
    const slides = [...(deckRef.current?.querySelectorAll<HTMLElement>('.overview-slide') ?? [])]
    let frame = 0
    const updatePage = () => {
      frame = 0
      const readingLine = Math.max(150, Math.min(window.innerHeight * .35, 250))
      const page = slides.find(slide => { const rect = slide.getBoundingClientRect(); return rect.top <= readingLine && rect.bottom > readingLine })
      if (page) setCurrentPage(Number(page.dataset.page))
    }
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(updatePage) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      document.title = previousTitle
    }
  }, [])

  function goToPage(page: number) {
    const next = Math.max(1, Math.min(portfolioSections.length, page))
    document.getElementById(`portfolio-page-${next}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
    setCurrentPage(next)
  }

  async function savePdf() {
    if (printingRef.current) return
    printingRef.current = true
    setPrinting(true)
    setNotice('')
    try {
      const images = [...(deckRef.current?.querySelectorAll('img') ?? [])]
      await waitFor(Promise.allSettled([document.fonts.ready, ...images.map(image => image.decode())]), 8000)
      if (images.some(image => !image.complete || !image.naturalWidth)) {
        setNotice('이미지가 아직 준비되지 않았어요. 잠시 후 다시 눌러 주세요.')
        return
      }
      window.print()
    } catch {
      setNotice('인쇄 창을 열지 못했어요. 브라우저의 인쇄 메뉴를 이용해 주세요.')
    } finally {
      printingRef.current = false
      setPrinting(false)
    }
  }

  return <article className="overview-reader">
    <div className="overview-reader-chrome">
      <div className="overview-toolbar">
        <span className="overview-toolbar-label">한눈에 보기</span>
        <div className="overview-page-control">
          <button type="button" aria-label="이전 페이지" disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)}><ReaderIcon name="left" /></button>
          <label className="overview-page-select"><span className="overview-page-position">{String(currentPage).padStart(2, '0')}<i>/ {portfolioSections.length}</i></span><span className="overview-sr-only">페이지 선택</span><select value={currentPage} onChange={event => goToPage(Number(event.target.value))}>{portfolioSections.map((section, index) => <option key={section.title} value={index + 1}>{section.title}</option>)}</select><ReaderIcon name="chevron" /></label>
          <button type="button" aria-label="다음 페이지" disabled={currentPage === portfolioSections.length} onClick={() => goToPage(currentPage + 1)}><ReaderIcon name="right" /></button>
        </div>
        <button className="overview-pdf-button" type="button" disabled={printing} onClick={() => void savePdf()}><ReaderIcon name="download" />{printing ? '준비 중' : 'PDF 저장'}</button>
      </div>
      {notice && <p className="overview-notice" role="status">{notice}</p>}
    </div>

    <div className="overview-deck" ref={deckRef}>
      <Spread number={1} label="2026" className="desk-cover">
        <div className="desk-stage">
          <h1>Portfolio</h1>
          <figure className="desk-portrait">
            <img src="/images/profile/profile.png" alt="정서영 프로필" />
            <figcaption>정서영 <span>기획 · 프론트엔드</span></figcaption>
          </figure>
          <ul className="desk-files" aria-label="프로젝트">
            {selectedProjects.map(project => <li key={project.title}>
              <div className="desk-file-image"><img src={project.cover} alt="" /></div>
              <span>{project.title}</span>
            </li>)}
          </ul>
        </div>
      </Spread>


      <Spread number={2} label="ABOUT" title="안녕하세요, 정서영입니다." className="overview-about">
        <div className="editorial-closing-layout">
          <section className="overview-about-profile">
            <div className="overview-about-intro">
              <img className="overview-about-portrait" src="/images/profile/profile.png" alt="정서영 프로필 사진" loading="eager" />
              <div className="overview-about-copy">
                <h3>사용자의 불편에서 다음 개선을 찾습니다.</h3>
                <p>어디서 작업이 끊기는지 화면과 데이터 흐름을 함께 살핍니다. 수정한 뒤에는 입력부터 저장·복귀까지 실제 기기에서 다시 따라가 봅니다.</p>
              </div>
            </div>
            <div className="editorial-contact" aria-label="연락처">
              <span className="editorial-contact-value">jszxro@naver.com</span>
              <span className="editorial-contact-value">github.com/jszxro</span>
            </div>
          </section>
          <section className="overview-about-experience">
            <h3>경험</h3>
            <ol className="editorial-experience">
              {experience.map(item => <li key={item.title}><time>{item.period}</time><div><h4>{item.title}</h4><p>{item.detail}</p></div></li>)}
            </ol>
            <div className="editorial-skill-lines">
              <p><b>Frontend</b></p>
              <Tags values={['React', 'Vue', 'TypeScript', 'React Native', 'Expo']} />
              <p><b>Backend / Data</b></p>
              <Tags values={['Spring Boot', 'Django', 'JPA', 'Python', 'SQL']} />
            </div>
          </section>
        </div>
      </Spread>

      <Spread number={3} label="01 / MY APPROACH" title={<>사용자가 다음에 할 일을<br /><em>화면에서 찾을 수 있게.</em></>} className="editorial-approach">
        <div className="editorial-approach-grid"><div className="editorial-belief"><span>WHAT I CARE ABOUT</span><p>사용자가 지금의 상황을 이해하고,<br /><strong>스스로 다음 행동을<br />선택할 수 있는 서비스.</strong></p><small>기능의 시작뿐 아니라 대기·실패·복귀까지<br />하나의 사용 경험으로 다루고 싶습니다.</small></div><div className="editorial-principles"><section><p className="editorial-label">PLANNING</p><h3>사용자가 판단할 기준을 먼저 정합니다.</h3><p>화면을 열자마자 알아야 할 정보와, 결정을 내리기 전에 필요한 근거를 읽는 순서대로 배치합니다.</p><aside><b>Dodam</b> 자산 조회를 상태 해석과 금융 행동 선택의 흐름으로 연결</aside></section><section><p className="editorial-label">ENGINEERING</p><h3>그 선택이 이어질 조건을 구현합니다.</h3><p>화면과 API가 같은 상태를 가리키도록 계약을 맞춥니다. 입력·화면 이동·재진입은 실제 기기에서 확인합니다.</p><aside><b>Geomate</b> 학습을 나갔다 돌아와도 상태와 필기를 복원하는 기준 정리</aside></section></div></div>
      </Spread>

      <Spread number={4} label="02 / HOW I WORK" title={<>문제를 발견하고<br /><em>실제 기기에서 확인하기까지.</em></>} className="editorial-process">
        <div className="editorial-process-timeline">
          <svg className="editorial-timeline-curve" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="overview-timeline-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--timeline-start)" />
                <stop offset="100%" stopColor="var(--timeline-end)" />
              </linearGradient>
            </defs>
            <path stroke="url(#overview-timeline-gradient)" d="M0 104 C58 139 130 142 192 142 C286 142 378 118 464 100 C550 82 652 55 736 42 C820 29 927 18 1008 25 C1089 32 1150 47 1200 69" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="editorial-process-grid">
            {workingSteps.map(step => (
              <li key={step.number}>
                <span className="editorial-step-number" aria-hidden="true">{step.number}</span>
                <div className="editorial-process-copy">
                  <h3>{step.title}</h3>
                  <p>{step.work}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Spread>

      <Spread number={5} label="03 / SELECTED PROJECTS" title="프로젝트 폴더" className="overview-project-library">
        <ol className="editorial-project-index">
          {selectedProjects.map(project => (
            <li key={project.title}>
              <div className="editorial-index-title">{project.title}{project.awarded && <Award />}</div>
              <div className="editorial-index-body">
                <img src={project.cover} alt="" loading="eager" />
                <div className="editorial-index-description">
                  <strong>{project.detail}</strong>
                  <time>{project.period}</time>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Spread>

      <Spread number={6} label="PROJECT 01 / GEOMATE" className="overview-project-chapter overview-project-chapter--geomate">
        <div className="overview-chapter-hero">
          <div className="overview-chapter-title">
            <div className="overview-chapter-name">
              <h2>Geomate</h2>
              <Award />
            </div>
            <p className="overview-chapter-headline">손끝에서 만나는<br />도형 학습.</p>
            <p>문제 사진 속 도형을 2D·3D로 복원해 직접 움직여 보는 Android 태블릿 앱.</p>
          </div>
          <ProjectScreens
            project="geomate"
            primary={{ name: 'workspace', caption: '도형 학습 공간' }}
            secondary={{ name: 'home', caption: '학생 홈' }}
          />
        </div>
        <div className="overview-chapter-notes">
          <div>
            <dl className="editorial-facts">
              <div><dt>기간 / 팀</dt><dd>2026.10 — 11 / SSAFY D103 · 6명</dd></div>
              <div><dt>담당 역할</dt><dd>학생 UI/UX · API 연동 · 태블릿 QA</dd></div>
            </dl>
            <Tags values={['React Native', 'Expo', 'TypeScript', 'TanStack Query', 'Zustand']} />
          </div>
          <ProjectContributions className="editorial-contribution" items={[
            '학생 홈·문제 등록·해석 결과 확인 화면 연결',
            '학습 공간 필기·답 제출 UI 개선',
            'Android 태블릿·릴리스 APK에서 해석 갱신과 학습 진입·복귀 검증',
          ]} />
        </div>
      </Spread>

      <Spread number={7} label="GEOMATE / PLANNING → INTERACTION" title={<>학생의 다음 행동을,<br /><em>서버 상태와 함께 설계했습니다.</em></>}>
        <div className="editorial-flow-layout"><div className="editorial-flow-screen"><Screen project="geomate" name="home" label="시작과 재진입을 연결하는 학생 홈" /><p className="overview-caption">예제로 시작하기 · 내 문제 가져오기 · 이어 풀기 · 복습</p></div><div className="editorial-flow-copy"><section><span className="editorial-label">사용자의 목표</span><h3>지금 풀 문제를 고르고, 하던 학습으로 돌아오기</h3><p>예제 ID·문제 ID·학습 시도 ID를 구분해 새 학습과 이어 풀기가 각각 맞는 화면을 열도록 했습니다.</p></section><section><span className="editorial-label">기획과 구현의 접점</span><h3>‘기다리는 중’에도 다음 행동을 알 수 있게</h3><p>서버 상태에 맞춰 등록·해석·조건 확인을 안내했습니다. 실패해도 수정 내용과 재시도 경로를 남겼습니다.</p></section></div></div><ol className="editorial-flow-strip">{['문제 가져오기', '해석 상태 확인', '원본·조건 확인', '예측·조작', '저장·복습'].map((title, index) => <li key={title}><span>0{index + 1}</span>{title}</li>)}</ol><p className="editorial-scope-note">AI 해석·기하 계산은 공용 엔진을 사용하고, 프론트엔드에서는 결과를 확인하고 이어가는 화면과 상태 흐름을 담당했습니다.</p>
      </Spread>

      <Spread number={8} className="overview-feature-case" label="GEOMATE / ENGINEERING CASE 01" title={<>필기가 어긋난 원인을,<br /><em>좌표의 기준에서 찾았습니다.</em></>}>
        <div className="editorial-case-layout"><div className="editorial-case-narrative"><section><span>문제</span><h3>패널을 접으면 필기가 밀렸습니다</h3><p>필기는 화면 픽셀을, 도형은 뷰포트를 기준으로 배치돼 패널 너비나 화면 크기가 바뀌면 어긋났습니다.</p></section><section><span>해결</span><h3>저장과 복원을 도형 뷰포트에 맞췄습니다</h3><p>필기를 저장할 때 좌표를 뷰포트 기준으로 변환하고, 다시 열 때도 같은 기준으로 배치했습니다.</p></section><section><span>확인</span><h3>이어 풀기와 완료 후 다시 열기를 검증했습니다</h3><p>패널 열기·닫기, 화면 크기 변화, 이어 풀기와 학습 완료 후 재진입까지 확인했습니다.</p></section></div><div className="editorial-case-evidence"><Screen project="geomate" name="workspace" label="필기·패널·도형이 함께 있는 학습 공간" /><div className="editorial-coordinate-flow"><span>저장된 필기</span><i>→</i><span>뷰포트 변환</span><i>→</i><strong>같은 렌더 기준</strong></div><blockquote>화면의 배치가 달라져도<br /><strong>사용자의 생각은 같은 자리에 남아야 했습니다.</strong></blockquote></div></div>
      </Spread>

      <Spread number={9} label="GEOMATE / ENGINEERING CASE 02" title={<>응답을 놓친 순간에도,<br /><em>안전하게 이어갈 수 있도록.</em></>} className="editorial-request-case">
        <div className="editorial-request-top"><p>서버가 요청을 접수한 뒤 응답만 유실되면, 사용자의 재시도가 중복 해석 요청으로 이어질 수 있었습니다. 화면 내부의 가드만으로는 재진입 이후를 막기 어려웠습니다.</p><div><span>MY DECISION</span><strong>요청 실패와 처리 실패를 구분하고,<br />서버 작업 상태를 확인하는 경로를 연결했습니다.</strong></div></div>
        <div className="editorial-state-grid"><section><h3>처리 중</h3><p>작업 상태를 조회하며 새 요청을 막습니다.</p></section><section><h3>접수 여부 불확실</h3><p>바로 재전송하지 않고 최신 작업부터 확인합니다.</p></section><section><h3>처리 종료</h3><p>자동 조회를 멈추고 결과 또는 재시도 경로를 안내합니다.</p></section></div>
        <div className="editorial-request-bottom"><section><h3>계정과 관리자 모드도 응답의 경계로</h3><p>계정·세션·모드가 달라졌을 때 늦은 응답과 이전 캐시가 새 화면에 섞이지 않도록 검사와 정리를 보완했습니다.</p></section><section><h3>알림을 숨기는 행동과 작업 취소를 분리</h3><p>UI를 닫는 것과 서버 작업을 중단하는 것은 다른 동작입니다. 화면의 안내가 서버의 실제 상태를 오해하게 하지 않도록 구분했습니다.</p></section></div>
      </Spread>

      <Spread number={10} label="PROJECT 02 / DODAM" className="overview-project-chapter overview-project-chapter--dodam">
        <div className="overview-chapter-hero">
          <div className="overview-chapter-title">
            <div className="overview-chapter-name">
              <h2>Dodam</h2>
              <Award />
            </div>
            <p className="overview-chapter-headline">금융 상태를 읽고,<br />다음 행동을 고르다.</p>
            <p>자산과 소비를 파악하고 금융 목표를 세우는 금융 코칭 앱.</p>
          </div>
          <ProjectScreens
            project="dodam"
            primary={{ name: 'report-overview', caption: '금융 상태 리포트' }}
            secondary={{ name: 'home', caption: '자산·목표 홈' }}
            phone
          />
        </div>
        <div className="overview-chapter-notes">
          <div>
            <dl className="editorial-facts">
              <div><dt>기간 / 팀</dt><dd>2026.08 — 09 / SSAFY D105</dd></div>
              <div><dt>담당 역할</dt><dd>프론트엔드 · UX 흐름 · API 연동</dd></div>
            </dl>
            <Tags values={['React Native', 'Expo', 'TypeScript', 'Expo Router', 'Reanimated']} />
          </div>
          <ProjectContributions className="editorial-contribution" items={[
            '홈·가계부·자산·목표 화면 구현',
            '발견·리포트 화면과 API 연동 개선',
            '로딩·빈 데이터·분석 전 동작 정의 및 Android 검증',
          ]} />
        </div>
      </Spread>

      <Spread number={11} className="overview-feature-case overview-feature-case--green" label="DODAM / PLANNING & IMPLEMENTATION" title={<>무엇을 보여줄지에 앞서,<br /><em>어떤 판단을 도울지 정했습니다.</em></>}>
        <div className="editorial-dodam-planning"><div className="editorial-planning-copy"><section><span className="editorial-label">기획의 기준</span><h3>현재 상태 → 비교 근거 → 실천할 행동</h3><p>금융 상태를 파악한 뒤 근거를 확인하고, 목표를 정하거나 변화를 추적하도록 화면을 연결했습니다.</p></section><section><span className="editorial-label">구현의 기준</span><h3>서버의 수치와 UI의 의미를 함께 보존</h3><p>404 응답의 분석 전 상태와 실제 오류를 구분했습니다. 진단 비중과 소비 변동성에 각각 맞는 단위와 표시 조건을 적용했습니다.</p></section><aside>데이터가 부족할 때는 이유를 설명하고,<br /><strong>확인되지 않은 금융 판단을 UI에서 덧붙이지 않았습니다.</strong></aside></div><div className="editorial-dodam-evidence"><Screen project="dodam" name="report-indicators" label="진단 근거와 지표를 확인하는 도담 리포트" phone /><Screen project="dodam" name="discovery" label="실천할 행동을 탐색하는 도담 발견 화면" phone /></div></div><div className="editorial-bottom-note"><span>WHAT I LEARNED</span><p>API의 숫자를 표시하는 일에는, 그 숫자가 사용자의 선택에서 어떤 의미를 갖는지 확인하는 책임이 함께 있었습니다.</p></div>
      </Spread>

      <WebProjectStudy name="projectree" />

      <WebProjectStudy name="dit" />

      <WebProjectStudy name="sangchu" />


    </div>
  </article>
}
