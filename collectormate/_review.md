# CollectorMate 사이트 출시 검토 기록

검토 기준: 2026-12-01 KST. 공개 정책이 아닌 내부 작업 기록. GitHub Pages의 기존 Jekyll 빌드에서 `_`로 시작하는 파일은 공개 페이지 대상에서 제외된다. 공개 전 산출물에서도 제외 여부를 재확인한다.

## 기준과 공개 경계

- 사이트 시작: `3f9539a9b45b81892419a2b6f8ec3643d1a96ff4`, 깨끗한 main. 작업 브랜치 `collectormate/site-foundation-20261201`.
- 앱 읽기 기준: `96f3203a03261d26b8b4870b9be37d4441b6c08f`, `C:/Users/rklvf/Desktop/Collector/moa-binder`. 앱 수정·빌드·실기기 실행 없음.
- 기존 배포: GitHub Pages legacy, main의 `/`, CNAME timeborns.com. main push가 배포를 유발하므로 이번에는 로컬 커밋만.
- 출시 준비, 포켓몬 카드·바인더 정리. 타 TCG/피규어, 외부 이미지, 국가 간 통합 수집은 현재 제공 기능으로 승격하지 않음.
- `src/domain/entitlement.ts`: 저장은 초안, 바인더별 명시적 무료 시작 기록부터 KST 달력 3개월. 만료는 기록 삭제가 아님. `free_initial`은 광고 off이며 즉시 광고 연장을 약속하지 않음.
- `src/config/features.ts`: 신규 사진 등록·교체는 운영 기본 off. `service.json` URL 공란, `shop-links.json` 링크 공란. 앱 연결은 별도 작업.
- 공개 정책은 **출시 전 검토본 / 정식 시행일·버전 미확정**. 제작일을 시행일로 쓰지 않음.

## 데이터 흐름 표 — 공개 초안 작성 전 정리

아래 법적 근거는 코드로 확정할 수 없다. 확인된 기능의 기술적 목적과 처리 근거 후보를 구분한다. 개인정보보호법 제15·16·17·22조의2·28조의8·30조를 공식 원문으로 확인했으며 법적 적합성 전체 검증을 뜻하지 않는다.

|항목|목적|처리 주체·저장 장소|수신자|보관·삭제|법적 근거·상태|확인 근거|
|---|---|---|---|---|---|---|
|토스 앱별 사용자 키|기기 저장 영역 구분|토스 발급, 앱에서 namespace 해시|앱 코드상 TimeBorns 서버 전송 경로 없음; 토스 처리 별도|namespace 구성; 법적 완전 익명으로 표현하지 않음|서비스 제공 목적의 필요성·최소성 및 토스 관계 확인 필요|platform/sdk.ts, persistence/repository.ts, 토스 식별키 문서|
|바인더·목표·보유·배치·메모·설정·규격|수집·실물 위치 기록|기기의 Toss Storage|사용자가 내보내는 백업 목적지 외 자동 기록 업로드 경로 미발견|앱 항목별 삭제, 백업 사본은 별도; 저장소 내부 정리 한계 추가 검토|서비스 제공 관계와 처리 근거 확정 필요|persistence/repository.ts, domain/operations.ts, state, screens/Etc.tsx|
|이용권·최초 무료 이력·광고 시도|기간 판정·중복 보상 방지|기기 저장소|동일; 광고 off|수동 백업에서 제외, 복원으로 재생성 안 됨; 실제 재설치 유지 미확인|기록 유지 필요 기간·삭제 범위 운영 확인|domain/entitlement.ts, domain/backup.ts|
|개인 사진·썸네일|개인 카드 기록|앱에서 축소/인코딩 후 기기 청크 저장|소스상 자동 업로드/자동 인식 없음|운영 신규 등록 숨김; 기존 보기·사진만 삭제·선택 백업|신규 진입 활성화 전 권한·고지·처리 근거 확인|config/features.ts, media/image.ts, repository.ts, Etc.tsx|
|수동 백업 JSON|기록 이전·복원|사용자가 선택한 파일/공유 서비스|사용자 선택 대상|사진 선택 포함, 사용자 키·이용권·광고시도·무료이력 제외; 사본 삭제는 저장한 곳에서|내보내기 선택과 개인정보 처리 동의를 동일시하지 않음|domain/backup.ts, Etc.tsx, platform/sdk.ts|
|CardCorpus 외부 이미지 요청|대상 식별 참고|현 앱 미구현, 사이트 JSON enabled=false|활성화 시 이미지 호스트; 국가·로그 보관·쿠키·Referer 미확인|현재 앱 네트워크 요청 검증 아님|활성화 전 권리 범위·수신자·국외이전 적용 검토|README.md 카탈로그 제외 필드, src 검색, 공급자 문서|
|runtime JSON 요청|공통 이미지 표시 제한|앱 소비 경로 미구현; 공개 시 GitHub Pages|사이트 호스팅 사업자에 IP·요청정보가 전달될 수 있음|호스팅 로그 범위/기간 운영 확인|호스팅 관계·국외이전 적용 확인|Pages API legacy main:/, 운영 응답 헤더|
|광고 SDK|향후 광고 제공·보상|free_initial 광고 호출 경로 off|토스 플랫폼 내부 통신은 실기기 미검증|현재 광고 요청 없음과 SDK 통신 절대 없음은 다름|활성화 전 고지·동의 필요 여부와 SDK 수신자 확인|monetization/config.ts, platform/sdk.ts, ui/Banner.tsx|
|제휴 링크|선택적 외부 상품 확인|shop-links.json 현재 빈 배열|현재 제휴 링크 없음|활성화 시 외부 판매자 처리 별도|제휴 표시와 실제 계약 확인|config/shop-links.json|
|문의 이메일·본문·첨부·회신|문의·권리 요청 처리|TimeBorns / Gmail|Google 메일 서비스; 실제 계약·국외처리 정보 미확정|목적 달성 후 불필요 기록 삭제 원칙; 실제 정리 주기·예외보존 확정 필요|문의 처리의 근거·보관 기준 확정 필요; 상거래 기간 임의 적용 금지|contact/index.html 공식 이메일, 사용자 지시|
|사이트 IP·요청·외부 폰트|페이지 전달·기존 서체 표시|GitHub Pages / Google Fonts|GitHub 및 Google; 국가·기간 관계 별도 확인|사이트 소스에 신규 추적기 없음; 응답/cookies 관측과 장기 보관은 별개|현재 활성 처리이므로 게시 전 운영 검토 필요|style.css Google Fonts import, 네트워크 QA|

## 한 번에 확인할 운영 입력

1. 운영자의 정확한 법적 명칭, 공개가 필요한 사업자 정보, 개인정보 보호 담당 연락 체계. 확인된 브랜드 TimeBorns와 공식 메일만 사용함.
2. 현재 활성인 로컬 식별/저장, Gmail 문의, GitHub Pages/Google Fonts 처리의 법적 근거·처리관계·필요한 국외이전 사항 및 실제 보유/파기 기준. 문의 상시 동의 체크박스는 새로 만들지 않음.
3. 아동 이용 대상과 현재 토스 조건, 필요한 경우 법정대리인 동의 절차. 나이 입력란을 만들어 해결했다고 하지 않음.
4. 정식 정책 버전·시행일, 약관 확인 방식, 토스 정책에 맞는 필수 안내 링크 연결과 실제 기기 전환 확인. Context7 검색만으로는 예외를 찾지 못했으나 공식 토스 문서 검색 후 서비스 오픈 정책 §2-2에서 법률상 고지·필수 안내 목적의 외부 링크가 허용될 수 있음을 확인함. openURL은 외부 브라우저/연결 앱을 여는 공식 경로. 개인정보·약관의 필수 안내 목적에 한정하고 앱 기능을 자사 사이트/iframe으로 대체하지 않음. URL 준비와 실제 앱 심사·동작은 별개.
5. 출시 appName/origin, service.json 연결, 실기기 삭제·재설치·기기변경·백업/사진/권한 검증. 개발 appName을 운영 URL이나 실제 origin으로 공표하지 않음.
6. 외부 이미지와 언어판 통합의 실제 구현·QA, 이미지 이용권한·처리 수신자·국가·기간·브라우저 요청 헤더. 현재 off인 기능의 미확인을 텍스트 서비스 전체 차단 사유로 확대하지 않음.

## runtime-policy.v1 계약과 권리 대응

주소: `https://timeborns.com/collectormate/runtime-policy.v1.json`. schemaVersion=1, revision=1, cacheMaxAgeSeconds=900, externalImages.enabled=false, provider=cardcorpus, allowedHosts=[img.cardcorpus.com], 두 차단 목록은 빈 배열.

- 내용 변경마다 revision 증가, updatedAt은 실제 변경 ISO 시각. 앱의 캐시 시계는 정상 응답/재검증 수신 시각이다. 같은 revision의 정상 재검증도 갱신한다. 실패·파싱·스키마 오류는 수신 시각을 갱신하지 않는다. 정상 정책을 한 번도 받지 못했거나 마지막 정상 수신부터 900초가 지나면 유효 정책 없음으로 취급한다. 앱 구현은 이때 신규 외부 이미지 요청과 공통 이미지 표시를 중단하고 텍스트를 유지해야 한다(fail closed). 실패 뒤에도 남은 기존 유효기간까지만 쓸 수 있으며, 만료된 enabled=true를 계속 쓰면 계약 위반이다. 이것은 소비 앱의 구현 요건이며 현재 앱에 구현됐다는 뜻은 아니다.
- 앱은 자체 허용 호스트와 교집합만 사용한다. 개인정보·문의 내용·임의 코드·리디렉션 필드 금지. `cc:세트#카드` ID와 공급자 image ID만 차단 목록에 넣는다.
- 전체 중단: enabled=false. 개별 중단: 확인한 ID만 목록에 추가. 공개 승인을 거쳐 기존 사이트 방식으로 배포하고 실제 응답과 앱의 표시/요청 중단을 따로 검증한다. 복구도 권리/오류 원인을 확인한 뒤 ID 제거 또는 활성화 + revision 증가, 승인·검증을 거친다.
- 권리 요청: 메일 접수 → 대상/권한 확인 → 필요 시 공통 이미지 잠정 비표시 → 검토·회신 → 조치 기록. 개인 수집 기록 삭제는 별도이며 중단 조치에 섞지 않는다. 이 작업에서 메일 발송 없음.
- 설정 캐시 900초와 CDN/브라우저 이미지 캐시는 별개. 전 기기 즉시 전파·이미 받은 파일 회수/완전삭제 보장 없음.
- 기존 운영 HTML 응답은 ACAO `*`, Cache-Control `max-age=600`, GitHub.com. 신규 JSON은 운영 404이므로 MIME·캐시·실제 운영 앱 origin CORS는 배포 후 재검증 필요. 별도 서버/프록시/헤더 설정 추가 없음. 로컬 JSON 응답과 CORS 미지원은 별도 기록.

## 출처와 자산

- 자체 CSS 바인더·추상 카드 도형: 컨셉 일러스트로 표시. 실제 앱 캡처 아님. 카드 그림·구 앱명·테스트 광고·개발 버튼 캡처 없음.
- 공유 OG: 기존 `assets/images/og-timeborns.jpg` TimeBorns 브랜드 이미지 재사용, 원본 변경 없음.
- CardCorpus: https://www.cardcorpus.com/docs/download — CC BY 4.0은 편찬 데이터, 원화·명칭 권리와 별개.
- 일본 공식: https://www.pokemon-card.com/policy.html — 공식 주소 자체가 재사용 허락이 아님.
- https://developers-apps-in-toss.toss.im/documentation/common/file-storage/storage — Toss 제거 시 저장소 삭제.
- https://developers-apps-in-toss.toss.im/guide/authentication/anon-key — 앱별 식별키, 법적 완전 익명 근거 아님.
- https://developers-apps-in-toss.toss.im/checklist/app-nongame.md — 앱 대신 외부 자사 사이트를 렌더링하는 우회 금지.
- https://developers-apps-in-toss.toss.im/guide §2-2 — 법률상 고지·필수 안내 목적 외부 링크 허용 가능. https://developers-apps-in-toss.toss.im/documentation/common/screen/open-url — 공식 openURL 동작. 실제 서비스 연결은 앱 담당 검증.
- 개인정보보호법: https://www.law.go.kr/법령/개인정보보호법 / 약관법: https://www.law.go.kr/법령/약관의규제에관한법률 — 공식 원문 확인. 제공된 약관법 deep link는 404여서 공식 법령 검색으로 제7조 확인.
- https://www.privacy.go.kr/front/bbs/bbsView.do?bbsNo=BBSMSTR_000000000049&bbscttNo=20885 — 2026 작성지침 게시 확인, PDF 전문 검토 아님.

## 검증·독립 검토

외부 QA 폴더: `C:/Users/rklvf/Documents/Codex/collectormate-site-20261201-1796112767319`. 최종 결과는 아래에 정리했다.

### 읽기 전용 소스 검토에서 보강한 사실

- 저장소 `repository.ts:134–160`은 최신·직전 스냅샷을 남기고 더 오래된 스냅샷 삭제 오류를 무시한다. 사진 청크 삭제도 오류를 무시한다(`194–198`). 화면 항목 삭제를 완전한 물리 소거로 표현하지 않음.
- `domain/ops.ts:135–181`: 바인더 삭제 후 보유·메모·사진·무료/광고 이력이 남을 수 있음. 보유 해제도 레코드 삭제가 아님(`232–244`). 전체 초기화/탈퇴 UI는 미발견.
- `backup.ts:40–59`: 사진 본문을 제외해도 사진 메타데이터(ID·크기·해시·연결 등)는 포함. `Etc.tsx:344–370` 특정 바인더 선택은 사진 본문 범위만 제한하며 기록 전체를 내보낸다. 읽히지 않는 사진은 건너뛸 수 있음.
- `backup.ts:171–304`: 현재 기록 우선 병합이며 설정·용품 수량·삭제 표식·lastObservedAt은 백업에 있어도 현재 값을 유지. 완전 롤백/모든 필드 복원을 약속하지 않음.
- `sdk.ts:114–124`: 파일 내보내기 SDK 완료가 실제 저장처의 파일 보관 성공을 확인하는 것은 아님. 암호화 없음.
- `ui/Banner.tsx:9–71`, `monetization/config.ts:25–56`: 광고 off는 앱의 TossAds.initialize·광고 preload 호출도 차단. 토스 호스트 자체 통신은 미검증.
- `goals.ts:143,389`: 일반 카드 목표는 언어판별 계산. 전국도감 종별 대표 목표는 선택 판본의 해당 종으로 충족 가능하나 같은 카드의 국가별 대응 통합은 아님. 목표 종류마다 필터 적용 범위 차이.
- `app/binderView.ts:90`: 보유만으로 목표 완료가 아니며 해당 칸에 맞는 실물을 배치해야 완료. `domain/sheets.ts:49,183`: 동일 기준 템플릿 뒤쪽 추가, 자동 재배정 아님.
- 앱 소스 검토 중 미추적 `scripts/import-relations.mjs`가 다른 작업에서 나타남. 앱 파일은 편집하지 않았고 지정 HEAD 검토에 포함하지 않음. 사이트 게시 전에 앱 최신 변경으로 설명 승격 여부는 별도 확인.

### 독립 검토 지적과 조치

- 제품 검토(Feynman, 읽기 전용): 새 저장 환경의 백업 복원 후 광고 off에서 목표·속지·배치 편집 재개 불가를 가이드·FAQ·약관에 명시. 같은 기기 삭제 표식에 해당하면 바인더 자체를 복원에서 건너뛴다고 정정.
- 개인정보/운영 검토(Hypatia, 읽기 전용): 광고 off를 운영 계획과 소스 조건으로 표시하고 실제 출시 번들 검증과 구분. 정책 미취득/만료 시 fail-closed 요건 추가, 앱 구현 완료 주장 없음.
- 정적/시각 QA와 독립 검토 공통 지적: 지원 카드 article 닫힘 누락, 본문 링크 색상 규칙이 CTA를 덮는 문제 수정. 흐름 카드 상단 간격도 전용 선택자로 정리.
- 기존 문의 이메일 320px overflow 357px은 기존 HEAD로 재현 후 해당 페이지 한정 줄바꿈 수정. 전역 CSS 수정 없음.
- 실제 운영자·보유/파기·외부 처리·아동 범위는 여전히 정식 적용 전 확인 항목. 독립 검토를 법무 승인으로 취급하지 않음.

+
+### 최종 검증 결과 (2026-12-01 KST)
+
+|검증|결과와 범위|
+|---|---|
+|화면|Windows Chrome 158.0.8127.37 / Playwright. 8페이지 × 320·375·430·1440px = 32조합, 신규 6페이지의 320px 글자 1.3배 = 6조합, 합계 38개 고유 조합 통과. 마지막 문구/홈 그리드 변경은 관련 9조합 추가 재확인. 실제 휴대폰 시스템 폰트 시험 아님.|
+|글자 확대|HTML 루트 font-size 16 → 20.8px 직접 변경. computed style로 적용 확인. OS 확대·브라우저 Zoom으로 보고하지 않음.|
+|레이아웃|가로 넘침·깨진 이미지·확인 대상 본문 clipping 없음. 홈에 6개 카드가 생겨 desktop 전용 새 클래스에서 3열×2행으로 배치; 기존 카드 내용·히어로 보존.|
+|콘트라스트|CTA·상태·기능 카드 본문·검토본 안내의 computed 전경/단색 배경 확인. 최저 7.21:1, 주요 CTA 7.73:1. 사이트 전체 WCAG 인증/스크린리더 실사용 검증이 아님.|
+|키보드|모바일 메뉴 24조합 click/Enter/Space 열기, Escape 닫힘·포커스 복귀, 닫힌 Escape 무간섭 확인. 실제 Tab 순서 skip→로고→메뉴 후 Enter/Escape 확인. FAQ Enter 펼침, 9개 모두 펼친 320px 화면 넘침 없음.|
+|링크|내부 URL/앵커 44개 HTTP 200·대상 확인, 주 CTA·출시 준비 앵커·홈 카드 실제 클릭 이동 확인. 권리 메일 제목 URL 인코딩 확인, 이메일 발송 없음. 외부 자료·서비스 고지 링크 6개 HTTP 200/리디렉션 확인.|
+|HTML/JS/SEO|6개 신규 HTML 태그 중첩·닫힘, 중복 ID, alt/ARIA 대상, 제목·canonical·OG 경로 검사 통과. node --check 통과. W3C 원격 업로드 검사 아님. sitemap 기존 없음, 새로 만들지 않음.|
+|JSON|로컬 HTTP 200, application/json, 계약 v1 키·타입·값 확인. Python 정적 프리뷰는 Cache-Control/ACAO 미제공. 운영 JSON은 아직 404이므로 운영 MIME·캐시·실제 app origin CORS 통과 아님.|
+|운영 헤더|기존 공개 페이지 GitHub.com, ACAO *, Cache-Control max-age=600. 로컬 브라우저에서 기존 운영 HTML을 cross-origin fetch해 200/cors 확인. 신규 정책 주소나 토스 실기기 검증을 대체하지 않음.|
+|네트워크|신규 추적기·외부 폰트 추가 없음. 기존 fonts.googleapis.com/fonts.gstatic.com 요청 관측. 검사 중 pageerror·실패한 자원 요청 0. 이 세션 빈 쿠키/저장소 관측이 제공자 로그 부재를 뜻하지 않음.|
+|회귀/범위|기존 추적 파일 44개 중 index.html/contact/index.html만 수정. 나머지 42개 SHA-256·크기 보존(공용 style.css, 앱 6페이지·기존 자산·app-ads.txt·CNAME 포함). Dayfall/The Rules 6페이지 375px 로컬 스모크, 전용 CSS 미적용·기존 링크 보존.|
+|독립 검토|제품·콘텐츠 Feynman, 개인정보·권리·운영 Hypatia의 별도 읽기 전용 검토 및 수정분 재검토. 보고된 문구·복원·마크업·CSS·캐시요건 지적 해소. 법무 승인이나 운영 사실 확정 아님.|
+|미실행|앱 빌드/소스 수정·토스 실기기·광고/사진 실기기·실제 이미지 차단 연동·운영 배포·push/PR/main 병합·콘솔·DNS·외부 연락. Jekyll 배포 빌드도 실행하지 않음.|
+
+수정 파일: 기존 `index.html`, `contact/index.html`; 신규 `collectormate/index.html`, `guide/index.html`, `privacy/index.html`, `terms/index.html`, `rights/index.html`, `support/index.html`, `site.css`, `site.js`, `runtime-policy.v1.json`, 본 `_review.md` — 총 12개.
+
+검토 자료: 외부 QA 폴더의 `preview-gallery.html`, `screenshots/`, `baseline.json`, `static-results.json`, `browser-results.json`, `final-targeted-qa.json`, `external-links.json`, `live-baseline.json`. 실제 앱 화면/이미지 권리 확인이 없어 사이트에는 자체 추상 도형만 사용함. Python 기본 실행기의 lxml 미설치로 표준 HTMLParser 기반 구조 검사 사용; 의존성 설치 없음. 처음 검사에서 지연 로드 미실행 이미지를 오류로 분류한 것은 eager decode 후 바로잡았으며 실제 이미지 실패는 0.
+
+정식 배포 전 확인할 대상은 위 운영 입력 목록이다. 현재 승인 범위에 따른 로컬 검토본은 완료했으며, 게시 승인이 있어도 미확정 개인정보 운영값을 먼저 확정하고 해당 처리 고지를 갱신해야 한다. 앱 서비스 URL 연결은 앱 담당자의 별도 작업이며 외부 이미지 기능의 활성화와 혼동하지 않는다.
+

## 2026-12-24 공유 링크 안내 화면 · 광고 연장 2개월 (공개 전)

- `collectormate/share/`: 앱 없이 공유 링크를 연 사람이 보는 화면. 주소의 # 뒤 글자를 브라우저 안에서만 읽어 이름과 소개 한 줄을 글자로만 표시. 저장·전송·추적 없음, noindex, sitemap 제외, CSP로 바깥 요청 차단.
- `.well-known/assetlinks.json`: Play 콘솔 「앱 서명」의 공개 지문 3개. Jekyll이 점으로 시작하는 폴더를 빼므로 `_config.yml`에 include 추가. 공개 뒤 주소가 200으로 열리는지 확인할 것.
- 광고 연장 3개월 → 2개월: 소개·사용법·이용약관(토스·Android)·번역. 0.1.9까지 3개월, 이미 받은 기간은 그대로라고 적음.
- 개인정보처리방침(토스·Android): 공유 링크에 담는 것, 전달되는 곳, 지울 수 없음을 추가.
- 0.1.10 출시보다 먼저 공개해야 함(약관의 「미리 알립니다」, 앱 링크 확인).
