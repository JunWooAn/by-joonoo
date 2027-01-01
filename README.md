# BY joonoo — 단독 브랜드 사이트 (v2.4.0 · GitHub Pages 배포 중)

> **v2.4.0 외부 진단서 반영 (2027-01-01)** — 사용자가 전달한 외부 진단서(`attachments/2027-01-01/BY JOONOO 홈페이지 정밀 진단 및 개선 제안서-181f79dda27648779839f6b477bd2a30.pdf`)의 지적 5묶음을 반영해 배포했습니다. ① 실마진 계산기 경계값 2건(판매가 0원 이하·수수료율 범위 밖) ② 무료 진단 폼 샘플 파일 안내 통일 ③ 사용법·카탈로그 등급 경계 바로잡기 + 홈 첫 화면 목적별 진입 3갈래 ④ 심사 중 2종 실제 화면·구성 프리뷰 연결 ⑤ 스위트 문구 다듬기 + 모바일 `눌러서 크게 보기` 안내. 지출 0원 · 크몽 10종·`jn-platform`·티스토리 무수정. 아래 v2.4.0 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.4.0 외부 진단서 반영 (2027-01-01)

**배경** — 2027-01-01 외부 정밀 진단서(7쪽)의 공개 관찰·독립 시험 지적을 반영. 수정 범위 밖(호스팅 정책·세션·백업 등 운영 정책 검토)은 건드리지 않았습니다.

1. **무료 실마진 계산기 경계값 2건** (`margin-calculator.html`·`styles.css`)
   - 판매가 `0`·음수(`-1000`)·빈값 → 계산을 멈추고 마진율 자리에 `계산 불가 · 판매가를 1원 이상 입력해 주세요` 표시(대금 `—`, 단위 숨김, 모바일 바 `계산 불가`, 입력란 `aria-invalid`·빨간 테두리).
   - 수수료율 `0%` 미만·`100%` 초과(`150%`) → 입력값과 계산값이 어긋나지 않도록 범위 밖 계산을 차단하고 `계산 불가 · 수수료율은 0% 이상 100% 이하로 입력해 주세요` 표시(수수료 줄에는 입력값 그대로 `150%`·금액 `—`). `0%`·`100%`는 정상 계산(0% → 마진 12,400원/41.5%, 100% → −17,500원/−58.5%).
2. **무료 진단 폼 샘플 파일 안내 통일** (`diagnostic.html`) — 상단 첫 안내를 `지금은 업무 내용과 회신 연락처만 적어 주세요. 샘플 파일은 개인정보를 가린 뒤 안내 메일에 답장으로 보내 주세요`로 교체(접수 결과 안내의 답장 문구와 일치).
3. **등급 경계 바로잡기** (`catalog.js`·`guide.html`·`solutions.html`·`index.html`)
   - JN 오토주문: 3단계 사용법이 오토문의 흐름처럼 보이던 문구를 주문·정산 중심으로 다시 쓰고(`정산·주문 시트 확인 → 답장 초안 복사(DELUXE 이상)`), STANDARD 단일 채널 / DELUXE 이상 2채널·AI 문의 분류·답장 초안(자동 발송 없음) / PREMIUM 3~5개 흐름을 카드·상세·비교표에 명시.
   - JN 쇼룸: `190,000원 STANDARD = 전화·카카오톡·예약 링크 버튼`, `접수 폼·구글시트 저장·이메일 알림 = DELUXE 390,000원~`으로 tagline·subtitle·outcome·features·tiers·steps·compareLine 통일.
   - JN 마진레이더: `정산 CSV 직접 업로드 · 엑셀(.xlsx)은 CSV로 변환 · 정산서 자동 수집·플랫폼 연동 없음`을 compareLine·subtitle·features·steps에 명시.
   - JN 오토문의: STANDARD 119,000원(폼·메일 1소스 분류·적재, AI 초안 없음) / DELUXE 189,000원~(AI 답장 초안·검토 상태·오류 알림, 자동 발송 없음) / PREMIUM 249,000원(2소스 통합·우선순위·주간 요약).
   - JN 미니봇: STANDARD 149,000원(카카오톡 채널 규칙형 버튼 봇·FAQ 15·상담원 연결, AI 아님) / DELUXE 299,000원(시트 접수·AI 답장 초안, 자동 발송 없음) / PREMIUM 599,000원(카카오톡+홈페이지 웹 2채널·주간 요약).
   - 홈 첫 화면(`index.html`) 상단에 목적별 진입 3갈래(`업무 자동화 제품` → solutions, `무료 계산기` → margin-calculator, `블로그·정보` → 티스토리 블로그) 추가.
4. **심사 중 2종 화면 이미지 연결** (`assets/platform-preview-desktop.jpg`·`assets/open-starter-preview.jpg`, `catalog.js`)
   - JN 업무 플랫폼: `deliverables/jn-platform-cloud/screenshots/live-quote-detail-desktop.png`(1280×1026, 견적 상세 실제 화면·가상 샘플 데이터)를 84% JPEG(93.5KB)로 복사. `v2-design-suite-desktop.png`·`v2-quote-pdf-sample.png`는 상단 `테스트 모드`·`테스트 회사` 문구가 있어 제외(브리프의 클린 조건에 맞춘 대체).
   - JN 오픈 스타터: `deliverables/kmong-jan3-launch/01-jn-open-starter/detail-01-overview.png`(1600×1000, 실제 크몽 상세용 구성 프리뷰 — 가상 회사 `도담테크` 예시·실제 납품 템플릿/안내서 PDF 화면)를 178KB JPEG로 복사. caption·alt·demoNote에 `구성 프리뷰 · 가상 예시` 명시(허위 고객 화면 아님).
5. **문구 다듬기 · 모바일 안내**
   - JN 스위트 `번들 할인 0%` 문구 삭제 → `개별 정가 합산 기준 · 우선 케어 + 납품 후 30일 동일 오류 무상 보완 포함`(features) / `개별 정가 합산 기준(1만 원 단위 정가) · 우선 케어 + 30일 무상 보완 포함`(priceNote).
   - `JN 케어`(파일형 월간 점검) ↔ `JN 업무 플랫폼`(로그인형 서버 업무 도구) 첫 줄 구분 유지(카드 `kind`·`tagline` 첫머리·solutions 안내문).
   - 상품 상세 데모 이미지 아래 모바일(≤640px) 전용 `눌러서 크게 보기` 짧은 안내(`.shot-tap-hint`) 추가, 기존 라이트박스 열기·ESC 닫기 동작 유지.
6. **버전 표기** — 8개 페이지 푸터 `운영 중 · v2.4.0`, `catalog.js`·`app.js`·`styles.css` 헤더 주석 갱신.
7. **검증·배포 (2027-01-01)** — 로컬 `work-tmp/by-joonoo-v24/verify_local.py` **34조합 0 FAIL**(17페이지 × 390×844/1280×800: HTTP 200·가로 넘침 0·콘솔/요청/응답 에러 0·이미지 깨짐 0·전 페이지 푸터 `v2.4.0`·계산기 경계값 8케이스·진단 문구·등급 경계·심사 중 2종 이미지·홈 3갈래·모바일 힌트·라이트박스·금지어/개인정보 0). 커밋 `05c0938db88f2632976f2838e5b8ce70078f5db8`(작성자 `JunWooAn <dkswnsdn123@naver.com>`, 13파일 +194/−80) → `JunWooAn/by-joonoo` main push → Pages `pages-build-deployment` run `53089998310` **success**, `pages/builds/latest` `built`(05c0938). 라이브 `verify_live.py` **34조합 0 FAIL**(동일 항목 + 라이브 10파일 sha256 로컬 일치). 라이브 스크린샷 `deliverables/by-joonoo-v24-mobile-home.png`·`by-joonoo-v24-solutions-mobile.png`·`by-joonoo-v24-calc-edge.png`·`by-joonoo-v24-guide-mobile.png`. 검증 스크립트·결과 `work-tmp/by-joonoo-v24/`.

---

# BY joonoo — 단독 브랜드 사이트 (v2.3.1 · GitHub Pages 배포 중)

> **v2.3.1 엄피 교차검증 보완 3건 (2027-01-01)** — `deliverables/improvement-queue.md`의 BY joonoo 항목 중 3건만 가볍게 반영했습니다. ① `JN 케어`(파일형 월간 점검) vs `JN 업무 플랫폼`(로그인형 서버 업무 도구) 카드 첫 줄 구분 강조 ② 심사 중 2종 placeholder 모바일 높이 축소 ③ `privacy.html` jsDelivr 항목 1줄 보완. 지출 0원 · 크몽 10종·`jn-platform` 무수정. 아래 v2.3.1 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.3.1 엄피 교차검증 보완 3건 (2027-01-01)

**배경** — 엄피가 2027-01-01 v2.3.0 캡처(`home`·`solutions`·`privacy`·`platform`)를 교차검증해 남긴 개선 큐 중 3건.

1. **JN 케어 vs JN 업무 플랫폼 카드 첫 줄 구분 강조** — 둘 다 `월 59,000원~`이라 가격만 보고 헷갈리지 않도록 `catalog.js`의 `type`·`tagline`을 `JN 케어` = `파일형 월간 점검·유지보수 구독`(태그라인 첫머리 `파일형 월간 점검 —`), `JN 업무 플랫폼` = `로그인형 서버 업무 도구 · 월 이용권`(태그라인 첫머리 `로그인형 서버 업무 도구 —`)으로 다듬음. `index.html` 길잡이 칩·안내문, `solutions.html` 바로가기 목록도 같은 표현으로 맞춤.
2. **심사 중 2종 placeholder 모바일 높이 축소** — `styles.css` 640px 이하에서 `.p-card-media--placeholder` `min-height: 180px → 104px`, `padding: 26px 22px → 14px 16px 28px`. 판매중 8종 썸네일(`.p-card-media img`) 영향 없음.
3. **`privacy.html` jsDelivr 항목 1줄 보완** — `글꼴 파일만 불러오며 입력하신 내용은 전송되지 않습니다.` 추가. 시행일 `2027-01-01` 유지(상·하단 5곳 일치).
4. **버전 표기** — 8개 페이지 푸터 `운영 중 · v2.3.1`, `catalog.js`·`app.js` 헤더 주석 갱신.
5. **검증·배포 (2027-01-01)** — 로컬 `work-tmp/by-joonoo-v231/verify_local.py` **0 FAIL**(20조합: 10페이지 × 390×844/1280×800, HTTP 200·가로 넘침 0·콘솔 에러 0·카드 첫 줄 문구·placeholder 높이 104px/180px·라이브 썸네일 8종 높이 220px 유지·금지어/개인정보/`JN 8종` 0) · 커밋 `7c1d2018da621ac1207393e3deab52af6fb1dedd`(작성자 `JunWooAn <dkswnsdn123@naver.com>`) → `JunWooAn/by-joonoo` main push → Pages `pages-build-deployment` run `53046019801` **success**, `pages/builds/latest` `built`(7c1d201). 라이브 `verify_live.py` **34조합 0 FAIL**(17페이지 × 390/1280: HTTP 200·가로 넘침 0·콘솔 에러 0·요청 에러 0·깨진 이미지 0·깨진 응답 0·전 페이지 푸터 `v2.3.1`·금지어/개인정보/`JN 8종` 0). 라이브 스크린샷 `deliverables/by-joonoo-v231-solutions-mobile.png`(390×844 전체) 추가로 `by-joonoo-v231-home-mobile.png`·`by-joonoo-v231-privacy-mobile.png`·`by-joonoo-v231-platform-mobile.png`. 검증 스크립트·결과 `work-tmp/by-joonoo-v231/`.

---

# BY joonoo — 단독 브랜드 사이트 (v2.3.0 · GitHub Pages 배포 중)

> **v2.3.0 JN 10종 전환·개인정보처리방침 신설 (2027-01-01)** — `deliverables/by-joonoo-precheck-2026-12-31.md`의 🔴 3건 + 🟡 반영 항목을 한 번에 수정해 배포했습니다. 크몽 판매중 8종은 그대로 두고, 승인 대기 2종(JN 오픈 스타터 · JN 업무 플랫폼)을 `status: 'review'`로 추가했습니다. 아래 v2.3.0 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.3.0 JN 10종 전환·개인정보처리방침 신설 (2027-01-01)

**배경** — 2026-12-31 14:39~14:47 사전 점검 결과(🔴-1 플랫폼 미연결 · 🔴-2 신규 2종/10종 미반영 · 🔴-3 2027-01-05 정가 전환 단정 · 🟡-1 가격·상품 구분 · 🟡-2 개인정보 처리방침 · 🟡-3 채널 링크 · 🟡-4 진단 Q1 · 🟡-6 © 2026·v2.2.3·면책).

1. **JN 업무 플랫폼 연결** — `catalog.js`에 `jn-platform`(`product.html?id=jn-platform`, `status: 'review'`) 추가. 월 구독형 59,000 / 99,000 / 169,000원(스타터·통합·도입+맞춤) · `1개월(30일) 이용권 · 자동갱신 없음` · 1회 구매형(390,000 / 690,000 / 1,190,000원)은 문의 시 별도 안내. `https://jn-platform.vercel.app/login`·`/terms`·`/privacy` 링크를 index·solutions·guide Q6/Q7·sitemap.html·상품 상세에 연결(상세 페이지 외부 링크 3개).
2. **JN 오픈 스타터 추가** — `open-starter`(`product.html?id=open-starter`, `status: 'review'`). 990,000 / 1,590,000 / 2,290,000원 · 14/21/28일 · STANDARD 오픈 1 / DELUXE 오픈 2 / PREMIUM 오픈 3 · 납품 후 30일 동일 오류 무상 보완.
3. **“JN 8종” 97곳 → “JN 10종(판매중 8 · 심사 중 2)”** — title·meta·og·twitter·JSON-LD OfferCatalog 10개·홈 범례/미니 프리뷰·guide3 확장 7종·solutions 필터(`회사 업무 도구 2`)·비교표·guide 사용법·sitemap.html·sitemap.xml(17 URL)·product 상태 pill(`승인 대기 · 심사 중`)까지 반영. `JN 8종` 잔존 0, `8종`은 “판매중 8종·판매중인 … 8종”처럼 사실 한정 표기에만 사용.
4. **심사 중 2종 처리** — `app.js` `STATUS_META.review = 승인 대기 · 심사 중`(`status--review`), 결제 버튼 대신 `무료 1차 진단으로 먼저 문의`(diagnostic.html?task=…)로 연결, 죽은 크몽 gig 링크(1027940·1028577) 0건. 실제 화면 전까지 카드·상세에 심사 중 안내 placeholder 표시.
5. **2027-01-05 정가 전환 표현 정정** — solutions.html·catalog.js priceNote 3곳: `2027-01-05부터 정가로 전환됩니다`(0건) → `2027-01-05 이후 순차 전환 예정 (지연·변경 시 크몽 공지사항 안내)`.
6. **가격·상품 구분 한 줄** — JN 업무 플랫폼(서버 로그인형) vs JN 케어(파일형 월간 점검), JN 오픈 스타터(회사 세팅 키트) vs JN 스위트(파일형 통합 허브)를 카드·상세·solutions 안내문에 고정.
7. **개인정보처리방침 전용 페이지** — `privacy.html` 신설(10개 조항, 시행일 2027-01-01): 계산기 입력 미전송 · Google Forms→구글시트 처리위탁·국외 이전(Google LLC, 미국) · GA4·Microsoft Clarity 쿠키 · 보관 기간 상담 종료 후 1년 · 문의 창구(무료 진단 폼·크몽 메시지, 이메일 비공개). 8페이지 푸터 개인정보 한 줄에 `privacy.html` 링크 + Google LLC/GA4·Clarity 간단 고지.
8. **푸터·공개 채널·연도·면책** — 푸터에 티스토리(`?utm_source=site&utm_medium=footer`)·유튜브 채널(`?utm_source=site&utm_medium=footer`) 링크. `© 2026` → `© 2027`, `v2.2.3` → `v2.3.0`, 홈·상품 상세에 `참고용 업무 도구이며 세무·회계·법무 자문이 아닙니다.` 1줄.
9. **무료 1차 진단 Q1 보강(접수 누락 방지 포함)** — `회사 홈페이지·기업 메일·백오피스` · `견적·미수금·업무 장부(로그인)` 칩 2개 추가(총 10개). Google Form Q1은 객관식 8개 선택지만 받으므로(실제 뷰폼 확인), `app.js`에서 새 칩 선택 시 폼에는 `기타`로 보내고 실제 선택값을 메모 앞에 `[업무 유형] …`으로 붙여 접수하도록 처리.
10. **검증·배포 (2027-01-01)** — 로컬 3중 검증 0 FAIL(정적 grep·숫자 대조 25항목 · 73조합 렌더 검증 · 기능 10카드/필터/접수 매핑) · 라이브 68조합(17페이지 × 390/1280 × 라이트/다크) 전부 200·가로 넘침 0·콘솔/요청 에러 0·깨진 이미지 0 · 라이브 27 URL HTTP 200 · 라이브 12파일 로컬 sha256 일치 · Pages `built`·`pages build and deployment` success(run `53043886754`, 커밋 `d9a158c`). 스크린샷 `deliverables/by-joonoo-v23-mobile-home.png` · `by-joonoo-v23-mobile-solutions.png` · `by-joonoo-v23-privacy-mobile.png` · `by-joonoo-v23-platform-mobile.png`. 검증 스크립트·원자료 `work-tmp/by-joonoo-v23/`.

---

# BY joonoo — 단독 브랜드 사이트 (v2.2.3 · GitHub Pages 배포 중)

> **v2.2.3 증빙·시연 동기화 (2026-12-30)** — 크몽 공식 증빙 규칙, JN 8종 전부 판매중(8/8), 8종 무상 보완 표기 통일, Before/After 16:9 시연 이미지 8종을 첫 화면·상품 상세에 반영했습니다. 아래 v2.2.3 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.2.3 증빙·시연 동기화 (2026-12-30)

**배경** — 2026-12-30 07:22 크몽 `@BYJooNoo` 실측 **전체 8 · 판매중 8 · 승인 전 0**(12-29 13:24 JN 스위트·JN 케어 승인 완료) · 오늘 확정된 크몽 공식 지출 증빙 규칙(`deliverables/kmong/douzone-and-copy-fix-and-verify-2026-12-30.md`) · `before-after-demo/` 오늘 수정·검증 완료본 · 뮤즈 2026-12-30 재검토(숫자 표기·신뢰 문구·제외 범위·진단 폼 Q1~Q5).

1. **크몽 승인 상태 8/8 동기화** — `catalog.js` 5종 `status: 'review'` → `'live'` + `kmongUrl` 추가(마진레이더 `998326` · 미니봇 `998441` · 쇼룸 `998579` · 케어 `1003638` · 스위트 `1003706`, 기존 장부 `960666` · 오토주문 `974197` · 오토문의 `974276`). `app.js` 승인 대기 분기 삭제 → 8종 카드·비교표·상세 모두 `판매중` + `크몽 안전결제`. 홈 범례 `JN 8종 전부 판매중 · 크몽 안전결제 가능`(live dot 8), solutions·guide Q6/Q7·diagnostic·상품 문의 메모의 "승인 대기·사전 문의·판매 중인 3종" 문구 **0건**.
2. **크몽 공식 증빙 규칙** — 7페이지 푸터·guide Q9/거래 안내·solutions 거래 안내·diagnostic 안내·`JN_POLICY.taxNote`: 주문 금액 세금계산서 불가 · 카드 결제=신용카드 매출전표 / 무통장·계좌이체=현금영수증(의뢰인 사후 신청, 결제 후 5일 이내) · 둘 다 지출 증빙용·매입세액공제 불가 · 크몽 구매 수수료(주문 금액의 4.5%) 세금계산서만 결제 단계 신청(구매 확정일 다음 날 크몽 명의 발행·매입세액공제 가능). `"부가세 포함"` 0건(계산기 `스마트스토어 판매수수료 3.0%(VAT 포함)`는 Npay 공시 요율 표기로 유지).
3. **8종 무상 보완 표기 통일** — `단품 6종(장부·오토주문·오토문의·마진레이더·미니봇·쇼룸) 14일 · 통합형 JN 스위트 30일 · 월 구독 JN 케어 30일 이용권`(FULL8) + `무상 보완 제외: 플랫폼 양식 변경 · 새 채널 추가 · 고객 파일 형식 변경 · 수정 횟수 초과(별도 견적) · 신규 기능 추가·문구/디자인 변경(별도 견적 또는 JN 케어 월 구독)`(EXCL)을 `JN_POLICY.warranty`(full/exclude/boundary)에 두고 index 약속 카드·solutions·guide Q3/Q10/범위·계약/note-box·catalog·상품 상세 메타에 같은 문장으로 반영. guide Q6 `JN 8종은 모두 크몽에서 살 수 있나요?`, Q9 `세금계산서·지출 증빙은 어떻게 되나요?`로 갱신, FAQ 10 == JSON-LD 10 유지.
4. **JN 스위트 6탭 표기** — `outcome`·`features`·3단계 사용법을 `데이터 탭 4개(랜딩문의·카톡봇문의·주문정산·월간점검) + 통합 대시보드·설정·안내 = 총 6탭`으로 통일(무상 보완 30일·작업 기간 STARTER 14일 유지). `4탭` 잔재 0.
5. **Before/After 16:9 시연 이미지 8종** — `deliverables/kmong/before-after-demo/`의 오늘 수정·검증본을 바이트 동일 사본 `assets/ba-{sheet,order,desk,radar,bot,showroom,care,suite}-16x9.jpg`(1280×720, 223~263KB)로 추가(원본 불변).
   - 홈 첫 화면 `hero-ba`: JN 장부 Before/After(`ba-sheet-16x9.jpg`) + `정산 마감, 40~60분 → 월 30분` + `JN 장부 보기 →`(product.html?id=sheet) · `무료 진단 신청`(diagnostic.html). 데스크톱 1280×800에서 문구·CTA 전체 + 이미지 상단 187px 노출, 모바일 390×844에서 이미지 전체(320×181) 노출. hero 패딩 축소·`grid-template-areas`(copy → ba → side)·640px 이하 이미지 우선 배치.
   - 상품 상세 8종: 히어로 바로 아래 `전후 비교 시연` 섹션(16:9 · 라이트박스 · `가상 예시 데이터` 캡션).
6. **히어로 신뢰 문구 정리(모바일)** — run-on 1줄을 칩 5개(`무료 1차 진단(1~2일 회신)` · `확정 범위 추가 비용 0원` · `단품 6종 14일 · JN 스위트 30일 무상 보완` · `자동 발송 0건` · `IT 몰라도 3단계 사용법`)로 분리. 390px에서 3행·86px(칩 높이 25px)로 빽빽함 해소.
7. **공통** — 7페이지 푸터 `운영 중 · v2.2.3`, `sitemap.xml` lastmod 2026-12-30, `styles.css` 헤더 주석 v2.2.3. `automation.html`·CI 자산·다크모드·계산기·P0 6패키지·guide3·정적 상품 링크 8종 유지.
8. **검증·배포 (2026-12-30)** — 로컬 `tools/verify_v23.py` **200 PASS / 0 FAIL** · 라이브 `tools/live_check_v23.py` **81 PASS / 0 FAIL** · 라이브 32파일 HTTP 200 + 로컬 바이트 일치 · GitHub Actions `pages-build-deployment` run `52636103102` **success** · 커밋 `80a54b51fc2c909399335a2377ac94fca99906ce`.
   - 참고: 배포 직전 GitHub 연결이 읽기 전용(설치 0개)이어서 `git push` 403 → 오빠가 Pickle GitHub App 설치(`All repositories`) 완료 후 push 성공.
   - 증빙 `evidence-v223/desktop.png`(라이브 1280 라이트) · `mobile.png`(라이브 390 라이트) · `mobile-dark.png`(라이브 390 다크) · `desktop-dark.png` · `mobile-light.png` · `product-ba-live-sheet.png` · `product-ba-live-suite.png` · `diagnostic-mobile-q1q5.png` · `diagnostic-mobile-q5.png` · `local-desktop.png`/`local-mobile.png`/`local-mobile-dark.png` · `product-ba-sheet.png`/`product-suite-ba.png`/`product-ba-lightbox.png` · 로그 `verify_v223_local.log` · `live_check_v223.log`.

---

# BY joonoo — 단독 브랜드 사이트 (v2.2.2 · 이전 버전 이력)

> **v2.2.2 무상 보완 14/30일 기준 반영 (2026-12-29)** — 단품 JN 6종은 납품 후 **14일**, 통합형 JN 스위트는 납품 후 **30일** 동안 같은 원인의 오류를 무상으로 수정해 드리는 기준으로 나누고, `JN 케어`(월간 점검·유지보수 월 구독)와는 별개임을 명확히 했습니다. 아래 v2.2.2 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.2.2 무상 보완 14/30일 기준 반영 (2026-12-29)

**배경** — 2026-12-29 확정 기준: 단품 `JN` 6종(장부·오토주문·오토문의·마진레이더·미니봇·쇼룸)은 **납품 후 14일 동일 오류 무상 수정**, 통합형 `JN 스위트`는 **납품 후 30일 동일 오류 무상 수정**, 확정 범위 내 추가 비용 0원. 신규 기능 추가·문구/디자인 변경은 별도 견적 또는 `JN 케어` 월 구독으로 연결. `JN 케어`는 월간 점검·유지보수 월 구독 상품으로 무상 보완 기간과 별개.

1. **`catalog.js` — 무상 보완 정책 단일 소스** (`JN_POLICY.warranty`, `warrantyDays`)
   - `JN_POLICY.warranty` 신설: `singleDays: 14` · `suiteDays: 30` · `single: '납품 후 14일 동일 오류 무상 수정'` · `suite: '납품 후 30일 동일 오류 무상 수정'` · `boundary: '신규 기능 추가·문구/디자인 변경은 별도 견적 또는 JN 케어 월 구독으로 안내'` · `careNote`.
   - 상품별 `warrantyDays` 필드: 단품 6종 `14` · `JN 스위트` `30` · `JN 케어` `null`(월 구독).
   - `scopeInclude`(단품 4항목: `납품 후 14일 동일 오류 무상 수정 (단품 JN 6종 · 확정 범위 내 추가 비용 0원)`) · `scopeIncludeSuite`(스위트 4항목: `납품 후 30일 ...`) · `scopeIncludeCare`(케어 4항목: 1개월 이용 기간의 월간 점검 10항목 등) · `scopeExclude` 공통 5항목(`신규 기능 추가·문구/디자인 변경(별도 견적 또는 JN 케어 월 구독)`, `수정 횟수 초과(별도 견적)` 분리) · `scopeExcludeCare` 4항목.
   - 문구 교체: `14일 동일 원인 오류 무상 케어` 0건 → `납품 후 14일/30일 동일 오류 무상 수정`. JN 오토주문 feature · JN 스위트 outcome·feature(30일 무상 보완) 반영.
2. **`app.js` — 상품 상세 포함/제외 박스 상품별 분기 + 히어로 무상 보완 메타**
   - `product.html?id=` 별로 포함/제외 박스를 `단품(14일) / JN 스위트(30일) / JN 케어(월 구독)`로 분기 렌더.
   - 상품 히어로(`.product-meta--warranty`)에 `무상 보완 · 납품 후 14일(단품) / 30일(스위트) 동일 오류 무상 수정 · 신규 기능 추가·문구/디자인 변경은 별도 견적 또는 JN 케어 월 구독` 표시. JN 케어는 `이용 방식 · 월 구독 상품(1개월 이용권 · 약정 없음) · 납품 후 무상 보완(단품 14일·JN 스위트 30일)과는 별개`.
3. **`index.html` — 약속 카드·히어로 신뢰 줄**
   - 약속 1 `확정 범위 추가 비용 0원` · 약속 2 `14일 · 30일 무상 보완`(단품 JN 6종 14일 / 통합형 JN 스위트 30일) · 히어로 신뢰 줄에 `단품 14일·JN 스위트 30일 무상 보완` 추가.
4. **`solutions.html` — `무상 보완 범위` 안내문 교체**
   - 단품 6종 14일·통합형 JN 스위트 30일·확정 범위 내 추가 비용 0원 · 포함/제외(신규 기능 추가·문구/디자인 변경은 별도 견적 또는 JN 케어 월 구독) · `JN 케어는 ... 월 구독 상품으로 무상 보완 기간과 별개입니다` 명시.
5. **`guide.html` — FAQ Q3 수정 + Q10 신설(FAQ 9 → 10문항, JSON-LD 10문항 100% 일치)**
   - Q3: 단품 14일·JN 스위트 30일 무상 보완 경계 + 케어 별개 문장. 진행 절차 04 · 초보자 안내 03 · 범위·계약 카드 · 거래 안내 note-box 동일 문장으로 통일.
   - Q10 신설: `무상 보완 기간이 지나면 수정은 어떻게 하나요? JN 케어와는 무엇이 다른가요?` — 무상 보완(단품 14일·스위트 30일)과 JN 케어 월 구독 구분.
6. **공통** — `styles.css`(`.product-meta--warranty` 스타일) · 7페이지 푸터 `운영 중 · v2.2.2` · `automation.html` 무변경.
7. **검증·배포 (2026-12-29)** — 로컬 `tools/verify_v22.py` **166 PASS / 0 FAIL** · 라이브 `tools/live_check_v22.py` **69 PASS / 0 FAIL** · 라이브 24개 파일 HTTP 200 + 로컬 바이트 일치 · GitHub Actions `pages build and deployment` run `52412616255` **success** · 커밋 `2ac951d9b0efe5a61762a22d289e45065bf739e9`. 증빙 `evidence-v22/live-product-suite-v222.png` · `live-product-suite-hero-v222.png` · `live-product-care-v222.png` · `live-home-promise-v222.png` · 로그 `evidence-v22/verify_v222_local.log` · `evidence-v22/live_check_v222.log`.

---

# BY joonoo — 단독 브랜드 사이트 (v2.2.1 · GitHub Pages 배포 중)

> **v2.2.1 다크모드 로고·버튼 대비 수정 (2026-12-29)** — 안드로이드 폰 다크모드에서 제보된 "워드마크 회색 박스 + `JN 제품 보기 →` 버튼 대비 저하 + 햄버거 회색 박스"를 수정했습니다. 아래 v2.2.1 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.2.1 다크모드 로고·버튼 대비 수정 (2026-12-29)

**원인** — 사용자 폰(안드로이드·삼성 인터넷)의 강제 다크(Auto Dark / Force Dark)가 라이트 테마 위에 자체 색 변환을 적용:
- 워드마크 SVG 안에 있던 흰 배경 `<rect width="1167" height="370" fill="#FFFFFF">`가 회색 박스로 반전됨
- `.menu-toggle`의 흰 배경(`#fff`)이 회색 박스로 반전됨
- `--ink`(#0f1b2d) 배경의 `.btn-primary`는 어두운 배경으로 그대로 남아, 어두워진 페이지 위에서 버튼 윤곽이 사라짐
- 참고: 기존 `color-scheme: only light` + `<meta name="color-scheme" content="only light">`는 삼성 인터넷의 강제 다크에는 무시됨(2026년에도 동일 보고).

**해결(둘 다 적용)** — ① 정식 다크 테마(`prefers-color-scheme: dark`) + ② 강제 다크에서도 깨지지 않는 라이트 테마:
1. `color-scheme: light dark`(CSS `:root` + 7페이지 meta)로 전환 · `theme-color` 라이트/다크 2종(`#ffffff` / `#0b131d`, `media`로 분기). Chrome Auto Dark는 사이트 다크 테마를 선언했으므로 강제 반전을 적용하지 않음.
2. `styles.css`에 `@media (prefers-color-scheme: dark)` 토큰 블록 신설 — `--bg #0b131d` · `--surface #14202f` · `--bg-tint #0e2629` · `--ink #eef3f9` · `--teal #2dd4bf` · `--primary-bg #2dd4bf` · `--on-primary #04231f` 등. 기존 하드코딩 색(`background: #fff` 40곳 중 39곳 → `--surface`, `color: #fff` 7곳 → `--on-primary`, `#cfe8e2`·`#d3ebe5`·`#bfe5de`·`#f6cccc`·`#fff5f5`·`#eef1f5`·`#475569`·`#d8ede8`·`#cfd6e0`·`rgba(15,27,45,.72/.74)`·`rgba(255,255,255,.9/.96)`)를 의미 토큰(`--surface`·`--teal-line`·`--primary-bg`·`--on-primary`·`--chip-overlay`·`--scrim` 등)으로 치환 → 7페이지 전체(계산기·진단·상품 상세·라이트박스 포함)가 다크 전환.
3. **워드마크**: 7페이지 헤더·푸터 14곳을 `<picture><source srcset="assets/by-joonoo-wordmark-a-dark.svg" media="(prefers-color-scheme: dark)"><img class="brand-logo" ...></picture>`로 교체(`.brand picture { display: contents; }`). 라이트/다크 두 SVG 모두 **배경 rect 제거(투명 배경)** — `brand-ci-v2` 원본에서 배경 rect 한 글자만 뺀 것과 바이트 동일. 삼성 인터넷은 SVG 내부 `path`를 전경으로 보고 밝기를 반전하므로 투명 배경 SVG는 박스 없이 밝은 글자로 렌더됨.
4. **버튼 대비**: `.btn-primary`를 토큰(`--primary-bg`/`--on-primary`)으로 정리 — 다크에서는 밝은 teal 배경 + 어두운 글자(`#04231f`, 대비 8.9:1), 라이트에서는 기존 네이비 버튼 유지 + `box-shadow: inset 0 0 0 1px var(--primary-ring)`(#0b7c70 1px 링)으로 강제 다크에서도 버튼 윤곽이 남음(다크에서는 `--primary-ring: transparent`).
5. **햄버거 토글**: `.menu-toggle` 배경을 `#fff` → `transparent`(라이트·다크 모두 테두리만으로 성립) → 강제 다크 회색 박스 제거.
6. 모바일 메뉴 CTA(`.mobile-menu .btn`) 글자가 `.mobile-menu a` 색에 덮여 어두워지던 v2.2.0 버그도 `color: var(--on-primary)`로 수정.
7. 푸터 버전 문자열 `운영 중 · v2.2.1`(7페이지) · `automation.html` meta color-scheme 동기화.
8. **검증**: `tools/verify_v22.py` — **162 PASS / 0 FAIL** (v2.2.0 127항목 유지 + v2.2.1 35항목 추가: 다크/라이트 색·로고 src·버튼 대비 계산·토글 투명·다크 11페이지 overflow/콘솔·증빙 3장). 증빙 `evidence-v221-mobile-dark.png` · `evidence-v221-mobile-light.png` · `evidence-v221-desktop-dark.png`.

---

# BY joonoo — 단독 브랜드 사이트 (v2.2.0 · GitHub Pages 배포 중)

> **v2.2.0 뮤즈 P0 6패키지 + 추천 A안 CI (2026-12-29)** — `deliverables/brand-site/muse-review-audit-2026-12-28.md`의 P0 6패키지와 `deliverables/brand-ci-v2/` 추천 A안(`By JooNoo-` 워드마크 + `JN` 심볼 파비콘)을 반영했습니다. 아래 v2.2.0 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.2.0 뮤즈 P0 6패키지 + 추천 A안 CI 반영 (2026-12-29)

1. **문제별 길잡이 3갈래 + 정적 상품 링크 8개** — `index.html` · `styles.css`
   - 홈 `#guide3` 섹션(정적 HTML): ① 매달 실마진이 안 보여요 → JN 장부(`product.html?id=sheet`) ② 정산 파일 합치는 게 반복돼요 → JN 오토주문(`?id=order`) ③ 같은 문의 답장이 밀려요 → JN 오토문의(`?id=desk`) + '함께 쓰면 좋은 확장 5종'(마진레이더·미니봇·쇼룸·케어·스위트) 정적 링크 5개. 각 카드에 `outcome` 한 줄 · 모바일 1열.
   - 초기 HTML의 `product.html?id=` 링크 **0 → 8건**(index.html) · 가격 기준 한 줄(`시작가 = 가장 낮은 단계 기준 · 범위가 커지면 단계 상승(시트 수·채널 수·수정 횟수) · 최종 금액은 무료 1차 진단에서 포함 범위와 함께 안내`)을 길잡이·미니 카드 아래에 추가.
2. **solutions 정적 바로가기 + HTML 사이트맵 + 푸터 사이트맵 링크** — `solutions.html` · `sitemap.html`(신규) · 6페이지 푸터 · `sitemap.xml` · `robots.txt`
   - `solutions.html` 카드 그리드 아래 정적 `JN 8종 바로가기` 목록(8링크) + `<noscript>` 문구 확장 → 초기 HTML 링크 **0 → 8건**.
   - `sitemap.html` 신규(주요 페이지 5 + JN 8종 8 = 13개 링크) · 6페이지 푸터 `바로가기`에 `사이트맵` 추가 · `sitemap.xml` 14 URL(lastmod 2026-12-29, sitemap.html 추가).
   - `robots.txt`는 `/by-joonoo/` 하위 경로에서만 제공됨(오리진 루트 `junwooan.github.io/robots.txt`는 404·별도 저장소 없음) — HTML 사이트맵 주석만 보강.
3. **가격 `~` 기준·3단 차이 요약** — `catalog.js` · `index.html` · `solutions.html`
   - `catalog.js`에 공통 정책 `window.JN_POLICY`(`priceBasis`·`scopeInclude`·`scopeExclude`·`privacyRetention`·`supportNote`·`taxNote`) 추가.
   - `solutions.html` 3단 가격 안내에 단계 차이 요약(시트 수·채널 수·수정 횟수·기간, JN 오토주문 3일/1회 → 5일/2회 → 10일/3회 예시) 추가.
4. **계산기 6.63% 구성·배송비 주의 정정** — `margin-calculator.html`
   - `mc-foot`: `6.63% = Npay 일반 3.63% + 스마트스토어 판매수수료 3.0%(VAT 포함)` · `4.63% = 3.63% + 마케팅 링크 유입 1.0%` · `쿠팡 8.58%는 카테고리 예시`. 칩 라벨도 `쿠팡 카테고리 예시 8.58%`로.
   - `mc-note`: `1원 안팎` 삭제 → 고객이 낸 배송비에도 Npay 수수료가 붙어 100원 단위로 차이가 더 커질 수 있고, 즉시할인·광고비·반품 비용은 계산에 빠져 있다고 정정. 팁 카드에 JN 마진레이더 링크 추가.
5. **포함/제외 범위·14일 케어 경계 통일 + 거래 안내** — `catalog.js` · `app.js` · `guide.html` · `solutions.html`
   - 공통 문장: 포함(견적서 범위·동봉 가이드와 3단계 사용법·14일 동일 원인 오류 무상 케어·납품 후 원본 시트·결과물 소유권) / 제외(플랫폼 양식 변경 대응·고객 파일 형식 변경·신규 채널 추가·범위 밖 기능 추가·수정 횟수 초과(별도 견적)·외부 도구 구독료(고객 계정 기준)).
   - 상품 상세(`product.html`)에 `포함 / 포함되지 않음` 박스(JS 렌더, `JN_POLICY`) · `guide.html` FAQ Q3/범위·계약/JSON-LD · `solutions.html` 안내문에 같은 문장.
   - `guide.html` FAQ **Q9 신설**(맥 엑셀 지원·쿠팡 외 채널·세금계산서 불가) → FAQ 9문항 == FAQPage JSON-LD 9문항. `거래 안내` note-box 추가.
6. **진단 문구·개인정보 보관 기간·세금계산서 안내** — `diagnostic.html` · 6페이지 푸터 · `guide.html`
   - `diagnostic.html`: "급한 건은 **판매 중인 JN 장부·JN 오토주문·JN 오토문의**의 크몽 안전결제 바로가기로" · 보관 기간 `상담 종료 후 1년(법령 의무 보존 제외)` · 개인(비사업자) 세금계산서 불가.
   - 6페이지 푸터(공통): 운영 줄에 `개인(비사업자) 판매자로 세금계산서 발행은 불가합니다`, 개인정보 처리 안내에 `보관 기간은 상담 종료 후 1년(법령 의무 보존 제외)`.
7. **추천 A안 CI** — `assets/` · 6페이지 헤더·푸터 · 파비콘
   - 헤더·푸터 워드마크 `assets/by-joonoo-wordmark-a.svg`(높이 44px · 모바일 40px · `AUTOMATION STUDIO` 서브라인 포함). 다크 변형 `by-joonoo-wordmark-a-dark.svg`도 assets에 복사(현 사이트에 다크 푸터 없음).
   - 파비콘: `jn-symbol-32.png`·`jn-symbol-64.png`·`jn-symbol.svg` 연결(+`favicon.png`/`favicon.svg` 동일 교체) · `apple-touch-icon.png` 180×180 JN 심볼로 재생성 · `og-image.png`는 유지.
8. **검증·배포 (2026-12-29)** — 로컬 `tools/verify_v22.py` **127 PASS / 0 FAIL** · 라이브 `tools/live_check_v22.py` **56 PASS / 0 FAIL** · 라이브 25개 파일 HTTP 200 + 로컬 바이트 일치 · GitHub Actions `pages build and deployment` run `52394260176`(066bbe0e3c) · `52394492199`(6acd7878ea) 모두 **success** · 증빙 `evidence-p0-ci-desktop.png` · `evidence-p0-ci-mobile.png` · `evidence-p0-ci-calc.png`(라이브 캡처) · `evidence-v22/` · GSC 색인 요청 9건 성공 / 1건 할당량 초과(`evidence-v22/gsc-index-requests-2026-12-29.md`).

---

# BY joonoo — 단독 브랜드 사이트 (v2.1.0 · GitHub Pages 배포 중)

> **v2.1.0 UX 수정 (2026-12-28)** — `deliverables/ux-audit-2026-12-28/first-order-simulation-report.md`의 이탈 포인트 3·4·5위와 모바일 가로 넘침을 수정했습니다. 아래 v2.1.0 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.1.0 UX 수정 — 첫 화면·상태 표기·계산기 모바일·가로 넘침 (2026-12-28)

1. **홈 첫 화면(이탈 3위)** — `index.html` · `styles.css`
   - 1280px 히어로를 2단(`.hero-grid`)으로 바꿔 오른쪽 공백(약 560px)을 **무료 실마진 계산기 미리보기 카드**(29,900 / 14,500 / 3,000 / 6.63% → 10,418원 · 마진율 34.8% · 가상 예시)와 **JN 8종 미니 프리뷰**(판매중 3 · 크몽 승인 대기 중 5)로 채웠습니다.
   - eyebrow `스마트스토어·1인 사업자 업무 자동화 · BY joonoo`, h1 `스마트스토어 정산·주문·문의, 엑셀·구글시트로 자동 정리`, h1 아래 `BY joonoo · JN 업무 자동화 — …` 한 줄 설명과 **`IT·엑셀이 낯선 사장님도 그대로 따라 하면 됩니다`** 안심 문구를 추가했습니다.
   - 푸터(6페이지 공통): **운영 BY joonoo · 크몽 안전결제 @BYJooNoo**(`https://kmong.com/@byjoonoo`) + **개인정보 처리 안내**(실마진 계산기 입력값 서버 미전송·미저장 · 무료 1차 진단 Google Forms 접수·구글시트 저장·진단 회신 용도·제3자 미공유). 버전 `운영 중 · v2.1.0`.
2. **상태 표기·내부 번호 정리(이탈 4위)** — `catalog.js` · `app.js` · `solutions.html` · `guide.html` · `diagnostic.html`
   - `catalog.js` 상태를 실제 크몽 현황과 일치: **판매중 3**(`JN 장부·오토주문·오토문의` · `live`) / **크몽 승인 대기 중 5**(`JN 마진레이더·미니봇·쇼룸·케어·스위트` · `review`). `출시 준비` 표기와 `kmongNo` 필드를 제거해 **`#998326` 등 내부 서비스 번호 0건**(카드·비교표·상세·FAQ·진단 프리필 메모 전부).
   - 승인 대기 5종 카드 각주: `크몽 승인 대기 중 — 영업일 7일 내 심사 결과 · 승인 전에는 사전 문의로 안내드립니다`. 상세 노란 안내: `크몽 승인을 기다리고 있습니다…`. CTA `사전 문의 · 승인 알림 받기 →`, 사전 문의 메모 `사전 문의: JN ○○`.
   - `JN 오토주문`·`JN 오토문의`·`JN 장부`에 크몽 실표기와 동일한 **정가 전환 고지(2027-01-05)** 를 상세 각주와 솔루션 카드 각주에 동기화(오토주문 199,000/329,000/490,000원 · 오토문의 149,000/249,000/329,000원 · 장부 39,000/69,000/99,000원).
   - `guide.html` FAQ Q6(화면 == FAQPage JSON-LD)을 5종 `크몽 승인 대기 중` 문구로 통일.
3. **무료 실마진 계산기 + 모바일 가로 넘침(이탈 5위)** — `margin-calculator.html` · `styles.css`
   - 모바일(≤1100px) **하단 고정 실시간 결과 바**(`#mc-mobile-bar`: 실마진·마진율 + `결과 보기 ↓`) 추가. 입력할 때마다 즉시 갱신, 적자면 붉게 표시, 결과 카드가 화면에 보이면 자동 숨김(`IntersectionObserver`).
   - 결과 후 1순위 CTA를 **JN 장부(35,000원~ · `product.html?id=sheet`)** 로, 2순위를 JN 오토주문(149,000원~)으로 변경.
   - 모바일 제품 상세 가로 넘침 CSS 원인 수정: `.product-hero { grid-template-columns: minmax(0,1fr) }` · `.product-copy { min-width: 0 }` · `.product-actions .btn { flex: 1 1 100%; white-space: normal; min-width: 0 }`. **8종 전부 390px `scrollWidth 390 <= clientWidth 390`(넘침 0px)**.
4. **검증** — `tools/verify_v21.py` 로컬 **102 PASS / 0 FAIL** · `tools/live_check_v21.py` 라이브 ALL PASS · 증빙 `deliverables/ux-audit-2026-12-28/fixed-site-home-desktop.png`(1280×800) · `fixed-site-home-mobile.png`(390×844) · `fixed-site-calc-mobile.png`(390×844).

---

# BY joonoo — 단독 브랜드 사이트 (v2.0.0 · GitHub Pages 배포 중)

> **v2.0.0 멀티페이지 리뉴얼 (2026-12-27)** — "깔끔한 멀티 페이지 + JN 브랜드명 전면 적용"으로 전면 개편했습니다. 아래 v2.0.0 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v2.0.0 멀티페이지 리뉴얼 — JN 8종 · 미니멀 라이트 디자인 (2026-12-27)

**방향** — 원페이지 스크롤 압박을 없애고 `index`(홈) · `solutions`(제품·가격) · `product`(제품 상세) · `guide`(사용법·FAQ) · `margin-calculator` · `diagnostic`의 멀티 페이지로 분리. 화이트/소프트 그레이 배경 + 딥 네이비 타이포 + 절제된 틸 포인트 1색의 미니멀 라이트 디자인 시스템(`styles.css` 전면 재작성)으로 통일했습니다.

1. **`catalog.js` — JN 정예 8종 단일 데이터 소스** (구 호수 표기 0건)
   - `JN 장부`(id `sheet`) — 셀러 정산·마진 엑셀 · `35,000 / 59,000 / 89,000원`(런칭가) · 판매중 · 크몽 `#960666`
   - `JN 오토주문`(id `order`) — 주문·정산 자동화 · `149,000 / 249,000 / 390,000원` · 판매중 · 크몽 `#974197`
   - `JN 오토문의`(id `desk`) — 문의 접수·답장 초안 · `119,000 / 189,000 / 249,000원` · 판매중 · 크몽 `#974276`
   - `JN 마진레이더`(id `radar`) — 정산·적자 경고등 웹앱 · `99,000 / 199,000 / 299,000원` · **크몽 심사 중 `#998326`**(kmongUrl 없음 · 사전 문의)
   - `JN 미니봇`(id `bot`) — 카톡·웹 AI FAQ 봇 · `149,000 / 299,000 / 599,000원` · 출시 준비
   - `JN 쇼룸`(id `showroom`) — 원페이지 문의·예약 랜딩 · `190,000 / 390,000 / 690,000원` · 출시 준비
   - `JN 케어`(id `care`) — 월간 점검·유지보수 구독 · `월 59,000 / 99,000 / 169,000원`(약정 0) · 출시 준비
   - `JN 스위트`(id `suite`) — 올인원 통합 허브 · `590,000 / 1,090,000 / 2,100,000원`(합산 정가) · 출시 준비
   - 한 줄 카피는 `deliverables/blog-affiliate/2026-12-27-mom-pickle-drafts.md`의 작업 2 카피를 반영. 각 항목에 `tagline · subtitle · audience · outcome · features(4) · guide · tiers(3) · steps(3) · image · demoVideo · inquiryTask/Note` 포함.
   - 공개 작동 영상은 `JN 장부`(26초) · `JN 오토주문`(25초) · `JN 오토문의`(25초) 3개만 연결.
2. **`index.html` (홈)** — 짧은 히어로(`반복 업무는 줄이고, 남는 시간은 늘리고.`) → 핵심 약속 3개(추가 비용 0원 · 14일 무상 케어 · 자동 발송 0건) → **JN 8종 미니 카드 그리드**(제목 · 1줄 카피 · 시작가 · `자세히 보기 →` → `product.html?id=`) → 무료 도구 2개(실마진 계산기 · 무료 1차 진단) → 심플 푸터. 긴 비교표·긴 FAQ·검증 로그는 홈에서 제거.
3. **`solutions.html` (제품 라인업·가격)** — 카테고리 필터 6탭(`전체 8 · 정산·장부 3 · 문의·응대 2 · 웹·랜딩 1 · 구독·관리 1 · 패키지 1`) + 8종 카드(스크린샷 · 3단 가격 요약 · `자세히 보기` · 크몽/사전 문의) + **비교표 1개(8행)** + 3단 가격·안전결제 안내. 모바일에서는 비교표가 카드형으로 전환.
4. **`product.html` (공통 제품 상세 · `?id=sheet|order|desk|radar|bot|showroom|care|suite`)** — `catalog.js`에서 제품을 그려 각 제품의 독립 상세 페이지처럼 표시: 핵심 혜택(이렇게 바뀝니다·이런 분께·혜택 4) · 3단 가격표 · 3단계 사용법 · 스크린샷(브라우저 창 프레임 + 라이트박스) · 데모 안내(영상 모달) · 다른 JN 제품 8칩 · CTA(크몽 안전결제 ↗ / 사전 문의 · 출시 알림 받기 / 무료 1차 진단). `JN 마진레이더`는 `크몽 심사 중 · 서비스 번호 #998326` 안내와 사전 문의 CTA 표시. 페이지별 title·meta·canonical·OG·JSON-LD(Product·Offer 3) 동적 갱신. 잘못된 id는 안내 + 8종 칩, id 없으면 `JN 장부` 기본 표시.
5. **`guide.html` (사용법·FAQ)** — 진행 절차 4단계 · 초보자 눈높이 안내(한눈에 보기 3 · 쉬운 용어 풀이 8 · 계정·데이터 안심 3 · 범위·계약 4) · JN 8종 3단계 사용법 카드 8장 · FAQ 8문항(FAQPage JSON-LD 8문항과 100% 일치).
6. **`margin-calculator.html` · `diagnostic.html` · `automation.html`** — 실마진 계산기 로직(10,418원 · 34.8% · 칩 6.63/4.63/8.58%) 100% 유지, 무료 진단 Google Forms 엔드포인트(`1FAIpQLSd…By1A` · `entry.92299928` · Q1~Q5 · 쿼리 프리필) 100% 유지, v2.0.0 라이트 디자인·공통 헤더/푸터 적용. `automation.html`은 새 페이지로 리다이렉트 매핑 갱신.
7. **공통** — 상단 내비 5개(`홈 · 제품·가격 · 사용법·FAQ · 무료 계산기` + `무료 진단` CTA) · 푸터 `운영 중 · v2.0.0` · GA4 `G-9P5KVBPLBH`(`kmong_click`·`diagnostic_submit`) · Clarity `zyci1uc0ue` · `color-scheme: only light` · 절대 HTTPS canonical/OG · `sitemap.xml` 13 URL(홈 · solutions · product 8종 · guide · diagnostic · margin-calculator) · 금지어 0건 · 구 호수 표기 0건.
8. **검증** — `tools/verify_v2.py` 로컬 ALL PASS(128 PASS / 0 FAIL) · `tools/live_check_v2.py` 라이브 ALL PASS · 증빙 `evidence-v2/desktop-home-v2.png` · `mobile-home-v2.png` · `desktop-product-v2.png` · `desktop-solutions-v2.png`.

---

# BY joonoo — 단독 브랜드 사이트 (v1.0.0 · GitHub Pages 배포 중)

> **v1.0.0 전면 리뉴얼 (2026-12-27)** — "구매 전 혜택·ROI를 한눈에 증명하고, 소비자의 지갑을 여는 정예 3~10호 자동화 쇼케이스 허브"로 전면 개편했습니다. 아래 v1.0.0 절을 먼저 읽고, 이전 버전 이력은 그대로 보존했습니다.

## v1.0.0 전면 리뉴얼 — 정예 3~10호 쇼케이스 허브 (2026-12-27)

**방향** — 단순 소개 페이지가 아니라 **구매 전에 혜택(무엇이 바뀌나)·가격(3단)·검증(로컬 자동 검증)·무료 체험을 먼저 보여 주고 지갑을 열게 하는 허브**. 기존 딥 네이비 + 틸 정체성에 웜 앰버 포인트를 더해 모던한 B2B/1인 셀러 SaaS 톤으로 전면 재설계(깔끔한 여백, 선명한 대비, 모바일 최적화, 카드·비교표·신뢰 배지, 초보자 눈높이 문구).

1. **`catalog.js` — 정예 3~10호 8종 단일 데이터 소스** (1·2호 개인 재무는 제외)
   - **판매중(live, 크몽 안전결제 직결)**: 3호 `#960666` 2027 스마트스토어·쿠팡 셀러 정산 마진 대시보드 **35,000 / 59,000 / 89,000원**(런칭가 · 2027-01-05부터 정가 39,000/69,000/99,000원, 첫 3명 한정 체크리스트 PDF 2쪽+질문 1회 답변) · 4호 `#974197` 정산 자동화 세팅 **149,000 / 249,000 / 390,000원**(3일/5일/10일 · 수정 1/2/3회) · 5호 `#974276` 문의 자동 분류·응대 시스템 **119,000 / 189,000 / 249,000원**(2일/4일/6일 · 수정 1/2/3회). 가격은 2026-12-27 크몽 라이브 페이지에서 재확인(3호 35,000~89,000 · 4호 149,000~390,000 · 5호 119,000~249,000).
   - **출시 준비 완료(ready, 미등록 · 사전 문의)**: 6호 ERP 웹앱 **99,000 / 199,000 / 299,000원**(가이드 11쪽) · 7호 카톡·웹 AI 미니봇 **149,000 / 299,000 / 599,000원**(14쪽) · 8호 원페이지 랜딩 **190,000 / 390,000 / 690,000원**(18쪽) · 9호 월간 점검·유지보수 구독 **월 59,000 / 99,000 / 169,000원**(약정 0 · 15쪽) · 10호 올인원 플래그십 허브 **590,000 / 1,090,000 / 2,100,000원**(번들 할인 0% 합산 정가 · 14쪽).
   - 6~10호에는 `kmongUrl`·`판매중` 표기 0건. 카드 CTA는 `사전 문의 · 출시 알림 받기 → diagnostic.html?task=…&note=사전 문의: …`로 연결(무료 진단 프리필).
   - 6~10호 카드 스크린샷은 실제 MVP 화면에서 만든 `assets/demo-erp6.png` · `demo-minibot7.png` · `demo-landing8.png` · `demo-care9.png` · `demo-hub10.png`(가상 샘플 데이터 라벨).
   - 데모 영상은 공개된 **3·4·5호 쇼츠 URL만** 유지(미완성 6~10호 영상 링크 0건).
2. **`index.html` — 구매 전 혜택을 증명하는 홈**
   - 히어로: `지갑을 열기 전에, 혜택부터 보여드립니다.` + 보장 필 + 무료 실마진 미리보기 카드(기본값 29,900/14,500/3,000/6.63% → 10,418원 · 34.8%) + 4 스탯(8종 · 3종 판매중 · 11,100건 로컬 자동 검증 · 0원 무료 체험) + 4 약속 스트립.
   - **`#compare` 혜택 비교표** — 8행(호수·상품·무엇이 바뀌나·이런 분께·시작가·상태/구매). 900px 이하에서는 행이 카드로 전환.
   - **`#lineup` 3~10호 상품 카드 8장** — 필터 `전체 8 / 판매중 3 / 출시 준비 완료 5`, 카드마다 혜택(이렇게 바뀝니다)·이런 분께·핵심 4줄·3단 가격·동봉 가이드·가격 각주·(3호) 첫 3명 혜택·작동 영상/크몽 링크/사전 문의. 스크린샷 클릭 → 라이트박스.
   - **`#free` 구매 전 무료 체험** — 실마진 계산기 · 무료 1차 진단 · 3·4·5호 25초 작동 영상(클릭 시에만 youtube-nocookie iframe).
   - **`#verify` 로컬 자동 검증 3단계** — 시나리오 **100/100** · 퍼징 **1,000/1,000** · 극한 스트레스 **10,000/10,000 PASS**, `로컬 자동 검증 완료` 기준 표기 + "실환경 검증 수치가 아닙니다" 고지.
   - **`#beginner` 초보자 눈높이** — 한눈에 보기 3단계 · 쉬운 용어 풀이 8개 · 자주 막히는 Q&A 5개(FAQPage JSON-LD와 100% 일치).
   - JSON-LD: `Organization` + `Service`(판매중 3종 OfferCatalog, 35000/149000/119000) + `FAQPage` 5문항.
3. **`solutions.html` — 라인업 상세 · 3단 가격 · 계산기** — 카드 8장(등급 칩 24개) + 예시 흐름 비교 + `#pricing` 3단 가격 안내(STANDARD/DELUXE/PREMIUM) + 안전결제 안내 + `#calculator` 예상 견적 계산기(기존 로직 그대로 → `diagnostic.html?task=&tool=&time=&note=` 프리필) + 무료 실마진 계산기 배너.
4. **`guide.html` — 진행 절차 · 3~10호 3단계 사용법 · 안심/계약 · FAQ 8** — 4단계 진행 절차, 8개 상품의 3단계 사용법 카드, 보안·계정 안심 3, 범위·계약 4, 자주 묻는 질문 8문항(FAQPage JSON-LD 8문항과 100% 일치).
5. **`diagnostic.html` · `margin-calculator.html`** — 기존 작동 기능 그대로(Google Forms `1FAIpQLSdohZ1XnnqeCSHwue47d6sMKSYGPpNtVh5XqxM44wKMlfBy1A`, `entry.92299928`, Q1~Q5, 쿼리 프리필 / 실마진 계산 10,418원·34.8%), v1.0.0 디자인·공통 6메뉴 헤더·푸터·모바일 CTA 바로 재적용.
6. **공통** — 6메뉴 내비(`홈 · 라인업·가격 · 혜택 비교 · 사용법·FAQ · 무료 계산기` + `무료 진단` CTA) · 푸터 `크몽 (3·4·5호 판매 중 · 6~10호 출시 준비)` · `운영 중 · v1.0.0` · GA4 `G-9P5KVBPLBH`(`kmong_click`·`diagnostic_submit`) · Clarity `zyci1uc0ue` · `color-scheme: only light` · OG/canonical · 금지어 0건 · `sitemap.xml` lastmod 2026-12-27.
7. **검증** — `tools/verify_v1.py` 로컬 ALL PASS · `tools/live_check_v1.py` 라이브 ALL PASS · 증빙 `evidence-v1/desktop-v1.png`(1440×900) · `evidence-v1/mobile-v1.png`(390×844 @2x).


정식 도메인 구매 전 **무료 GitHub Pages**(`https://junwooan.github.io/by-joonoo/`)에 배포해 운영 중인 **정적 HTML/CSS/JS 사이트**입니다.
결제·폼 전송·계정 연동은 전혀 없습니다. `index.html`을 브라우저로 열면 로컬에서도 바로 동작합니다(인터넷 없이도 동작, 폰트만 CDN 미로드 시 시스템 한글 폰트로 대체).

## v0.5.0 하이브리드 멀티페이지 — 3호 데모 쇼츠 연결 · 14일 통일 · 사용가이드 표기 정정 (2026-12-25)

메인을 가볍게 줄이고 상세·매뉴얼·진단을 전용 페이지로 분리했습니다. 가격·링크·폼·추적은 그대로이며, 3호(`#960666`) 안전장치를 **14일 동일 원인 오류 무상 케어**로 통일하고 3호 사용가이드 표기를 바로잡았습니다.

1. **`index.html` (메인 홈 — 가벼운 핵심 원스크롤)** — 히어로(초간편 포지셔닝 + `무료 1차 시안·데모/환불 보장` 필 + 4 Promises + CTA `무료 1차 진단 신청` → `diagnostic.html`, `작동 데모 보기` → `#demos`) · **정예 3대장 요약**(3호·4호·5호 카드 + 오픈 예정 2종 요약, 상세는 `solutions.html`) · **작동 데모 3개**(3·4·5호 영상 모달 전부 연결 — LIVE DEMOS 스트립 3장) · 예상 견적 계산기 직결(`solutions.html#calculator`) + **다음 페이지 3개 카드**(`상품·견적 전체 보기 →` / `사용법·매뉴얼·FAQ →` / `무료 1차 진단 →`). 전체 카탈로그·요금·진단 폼·FAQ는 메인에서 제거해 가볍게 만들었습니다.
2. **`solutions.html` (상품 상세 · 필터 · 예상 견적 계산기)** — 기존 `#solutions` 벤토 4카드 · `#demos` 카탈로그(필터 6탭 `전체 5 · 정산·엑셀 1 · 문의·AI 1 · 대시보드 1 · 웹·랜딩 2 · n8n·Make 0` + 카드 5장 + LIVE DEMOS 3편 + 예시 흐름 비교 + 라이트박스) · `#pricing` 요금 3단 · `#calculator` 예상 견적 계산기(+ 무료 실마진 계산기 배너). 계산기의 `이 조건으로 무료 1차 진단 신청`은 이제 **`diagnostic.html?task=…&tool=…&time=…&note=…`로 이동**합니다(업무 유형·추천 도구·희망 일정·계산기 메모 자동 전달).
3. **`guide.html` (진행 절차 · 3단계 사용법 · 보안/계약 · FAQ)** — `#start-guide` 4단계 진행 절차(01 무료 1차 진단 → 04 검수·사용법 인계) · **3·4·5호 각각의 3단계 사용법 요약 카드**(3호 파일 받기 → 설정·상품마스터 입력 → 주문정산 입력 후 대시보드 확인 / 4호 사전 체크·설문 → 허용 → 검토대기·답장 초안 복사 / 5호 사전 체크·설문 → 허용 → 문의·초안 검토 탭에서 초안 확인·보내기) · 보안·계정 안심 3줄 · 범위·계약 요약 4줄 · **통합 FAQ 5문항**(기존 Quick FAQ와 `#faq`를 중복 없이 합침: 매크로 보안→Q1, 개인정보 샘플→Q2, 기간·비용→Q4, 자동 답장·크몽 없이 의뢰→Q5) · 기존 `#process`·`#faq` 중복 섹션 제거. **`FAQPage` JSON-LD**는 온페이지 `<details>` 5문항과 100% 일치.
4. **`diagnostic.html` (무료 1차 진단 전용 페이지)** — `#diagnostic` 폼 전체(Q1~Q5, 필수 연락처 `entry.92299928`, Google Forms `1FAIpQLSdohZ1XnnqeCSHwue47d6sMKSYGPpNtVh5XqxM44wKMlfBy1A` 그대로 작동). URL 쿼리스트링 `?task=&tool=&time=&note=`가 있으면 **Q1 라디오·Q2 도구 체크·Q3 선택(일치 시)·Q4 메모를 자동 프리필**하고 상단에 프리필 배너(업무 유형·사용 도구·희망 일정·계산기 메모)를 표시합니다. 테스트 제출은 하지 않습니다.
5. **공통 내비게이션** — 모든 페이지(홈·솔루션·매뉴얼·FAQ·계산기·무료 진단) 헤더를 **`홈` · `솔루션` · `매뉴얼·FAQ` · `계산기` · `무료 진단`(버튼)** 5개로 통일하고 현재 페이지에 `aria-current="page"`. 모바일 하단 고정 CTA 바(`무료 1차 진단 → diagnostic.html`, `크몽 상품 보기 ↗`)는 `index.html`·`solutions.html`·`guide.html`·`margin-calculator.html`에 유지. `margin-calculator.html`도 같은 5개 메뉴 헤더와 모바일 CTA 바로 정리했습니다. `automation.html`은 리다이렉트로 유지.
6. **공통 유지** — GA4 `G-9P5KVBPLBH`(`kmong_click`, `diagnostic_submit`), Clarity `zyci1uc0ue`, `color-scheme: only light`, 페이지별 absolute HTTPS canonical/og:url·og:image, JSON-LD(`index.html`: `Organization`+`Service` / `guide.html`: `FAQPage`), 금지어 0건. `sitemap.xml`에 `solutions.html`·`guide.html`·`diagnostic.html` 추가(총 5 URL). 푸터 `운영 중 · v0.5.0` 통일.
7. **3호 데모 쇼츠 연결** — `catalog.js` 3호 `demoVideoUrl: https://www.youtube.com/shorts/FsaR_M-6Hfw`(공개 2026-12-25, 25.83초), `demoVideoDur: '26초'`·`demoVideoOrder`(3·4·5호 순서). `app.js` 영상 스트립은 카탈로그 그리드가 없는 `index.html`에서도 렌더링, 클릭 시에만 `youtube-nocookie.com/embed/FsaR_M-6Hfw?autoplay=1` iframe 생성(초기 0개, 닫으면 제거).
8. **3호 14일 통일 · 사용가이드 표기** — `catalog.js` 3호 `revisions: '14일 무상 케어'`, `app.js` 계산기 대시보드 `rev: '14일 무상 케어'`(3곳). 3호 카드의 `그림 매뉴얼 PDF` 문구를 **`3단계 사용법 + 사용가이드 PDF 6쪽 + 그림 미리보기 9장`**으로 정정(그림 매뉴얼 업그레이드는 별도 진행 중). 사이트 내 `7일 내 수정본` 0건.
9. **검증** — `tools/verify_v050.py`(로컬 ALL PASS) · `tools/live_check_v050.py`(라이브 ALL PASS). 로컬/라이브: 콘솔 에러 0 · 깨진 이미지 0 · 1440·390 `overflow-x 0` · 6개 페이지 HTTP 200 + 바이트/blob SHA 일치 · 계산기→진단 프리필·3호 영상 모달 iframe 지연 로드 확인. 증빙 `previews/live-v050-home-desktop.png`, `previews/live-v050-solutions-desktop.png`, `previews/live-v050-guide-desktop.png`.

## v0.4.6 크몽 3·4·5호 통일 개편 — 초간편 포지셔닝 · 시안/환불 보장 · 범위·계약 카드 · 카드 3단계 사용법 (2026-12-25)

크몽 정예 3대장(3·4·5호) 보완 지시에 이어 “주누 홈페이지에도 적용해야 해” 지시로 사이트 메시지를 100% 통일했습니다. 가격·링크·폼·추적은 그대로입니다.

1. **히어로·도입부 포지셔닝** — `index.html` 히어로 `lede`를 `복잡한 ERP가 부담스러운 1인 셀러·소상공인을 위한, 버튼 몇 개로 바로 쓰는 초간편 업무 자동화.`로 시작하도록 다듬고(특정 타사 언급 없음), `<meta description>`·`og:description`·`twitter:description`도 같은 톤으로 통일. 4 Promises 4번째 항목은 `3단계 사용법 + 그림 매뉴얼 PDF`로 변경.
2. **신뢰·환불 보장 문구** — 히어로에 `.hero-guarantee` 필 (틸 테두리): `무료 1차 시안·데모 먼저 확인 후 진행 · 약속된 기능이 기준 미달 시 수정/환불 보장`. 히어로 세로 여백을 살짝 줄여 1440×900에서 히어로·보장 필·4 Promises 스트립까지 한 화면(스트립 하단 876px).
3. **`#start-guide` 범위·계약 요약 카드** — `.start-lower`를 3열(`assure-card` · `scope-card` · `start-faq`)로 바꾸고, 보안·안심 카드 옆에 `Scope & Contract` 카드 4줄(`포함 범위 사전 확정` / `범위 밖 작업은 별도 견적` / `14일 동일 원인 오류 무상 케어` / `외부 API·도구 요금은 의뢰인 계정 기준`)을 같은 높이로 배치. 1040px 이하에서는 세로 스택.
4. **카탈로그 카드 1~3 (4호 `#974197` · 5호 `#974276` · 3호 `#960666`)** — `catalog.js` `subtitle`·`summary` 첫머리와 `features` 1번에 `3단계 사용법 + 그림 매뉴얼 PDF 포함`을 명시. 3호 요약·부제에 `스마트스토어 정산 · 쿠팡 정산 · 마진 계산 · 수수료 · 부가세` 키워드를 담고, 부가세관리 시트·부가세·종합소득세 가이드는 DELUXE 이상 포함임을 정확히 표기. 가격·링크·오픈 예정 상태·데모 영상은 그대로(3호 35,000원~ · 4호 149,000원~ · 5호 119,000원~).
5. **유지** — GA4 `G-9P5KVBPLBH`(`kmong_click`, `diagnostic_submit`), Clarity `zyci1uc0ue`, Google Form Q1~Q5(`entry.92299928`), JSON-LD(`Organization`+`Service`+`FAQPage`, FAQ 문구 그대로라 100% 일치 유지), 모바일 하단 고정 CTA 바, `color-scheme: only light`, 무료 실마진 계산기, 데모 영상 모달, OG/canonical. 금지어 0건. 푸터 `운영 중 · v0.4.6`.
6. **배포·검증** — 커밋 `d88fd32d225c8b36a5082fee223964b5139eb68f` (`main`, `JunWooAn/by-joonoo`) · GitHub Actions `pages build and deployment` run `51752239886` **success** · 라이브 HTTP 200 + `index.html`·`catalog.js`·`styles.css` 로컬/원격 blob SHA 일치 · `tools/verify_v046.py`(로컬 ALL PASS) · `tools/live_check_v046.py`(라이브 ALL PASS) · 콘솔 에러 0 · 1440·390 `overflow-x 0`. 증빙 `previews/live-v046-hero-desktop.png`, `previews/live-v046-guide-desktop.png`, 보조 `previews/v046-guide-desktop.png`, `previews/checks/v046-hero-desktop.png`, `previews/checks/v046-guide-mobile.png`.

## v0.4.5 Q5 연락처 · 신청 전 안내(4단계·보안·FAQ) · 모바일 하단 CTA · JSON-LD (2026-12-25)

1. **진단 폼 Q5 `회신받을 이메일 또는 연락처` (필수)** — Google Form `1RsWgh-s9tEozfidcDWFkeB_nKlrgN0jlF27en-34LgQ`에 단답형·필수 질문 추가(`entry.92299928`). `index.html` `#diagnostic`에 `#field-contact` 입력란(`required`, placeholder `이메일 또는 휴대폰/오픈채팅 링크`, 개인정보 안심 문구 1줄) 추가, `app.js` `DIAG_FORM.entries.contact`로 `formResponse` POST에 연동. 빈 값 제출은 차단(힌트·빨간 테두리), 성공 패널 요약에 `회신 연락처` 표시, GA4 `diagnostic_submit`에 `has_contact: 'yes'` 추가(연락처 값 자체는 GA4로 보내지 않음). 문구 `4개 항목` → `5개 항목`. 연결 시트 `Form_Responses`에 Q5 열 자동 추가(중복 생성된 여분 열 1개는 삭제 정리).
2. **신청 전 안내 섹션 `#start-guide` (`#diagnostic` 바로 위, 라이트 테마)** — 4단계 진행 절차(`01 무료 1차 진단(1분) → 02 범위·견적 확정 → 03 크몽 안전결제·제작 → 04 검수·사용법 인계`), 보안·계정 안심 3줄(비밀번호 요청 없음·공유/권한 초대 · 샘플 데이터 우선 · 결과물·원본 시트 의뢰인 소유), 접이식 `<details>` FAQ 5문항(코딩/IT 몰라도 되나요 / 비밀번호를 넘겨야 하나요 / 결제 후 안 되면 / 제작 기간·추가 비용 / 크몽 없이 직접 의뢰).
3. **모바일 하단 고정 CTA 바 (≤768px 전용)** — `무료 1차 진단`(`#diagnostic`) + `크몽 상품 보기 ↗`(크몽 프로필 `https://kmong.com/@byjoonoo`, 새 탭). `env(safe-area-inset-bottom)` 반영, 데스크톱은 `display:none`. `#diagnostic` 섹션이 화면에 들어오면 `is-hidden`으로 숨기고, 모바일 푸터 하단 여백으로 바가 가리지 않게 함(IntersectionObserver).
4. **JSON-LD (`index.html` `<head>`)** — `Organization` + `Service`(OfferCatalog: 셀러 손익·마진 대시보드 35,000원 · 문의·AI 119,000원 · 정산 자동화 149,000원, 각 크몽 gig URL) + `FAQPage`(위 `<details>` 5문항과 100% 일치). 별점·리뷰(`aggregateRating`/`review`) 없음.
5. **유지** — GA4 `G-9P5KVBPLBH`·`kmong_click`·`diagnostic_submit`, Clarity `zyci1uc0ue`, `color-scheme: only light`, OG/canonical, 크몽 결제링크 3개, 무료 계산기, 데모 영상 모달, 금지어 0건. 푸터 `운영 중 · v0.4.5`.
6. **검증** — `tools/verify_v045.py`(로컬) · `tools/live_check_v045.py`(라이브): Q5 POST `entry.92299928`, 목록·문구·JSON-LD 일치, 모바일 바 표시/숨김, overflow-x 0(1440·390), 콘솔 에러 0. 라이브 테스트 제출 1건(`[테스트] Q5 연락처 연동 확인` / `test@example.com`)이 Google Forms 응답 요약·개별 응답·`Form_Responses` 시트에 Q5까지 저장되는 것 확인. 증빙 `previews/live-v045-faq-desktop.png`, `previews/live-v045-mobile-sticky.png`, `previews/live-v045-diagnostic-success.png`, `previews/v045-start-guide-desktop.png`, `previews/v045-mobile-sticky-*.png`.

## v0.4.3 검색엔진 등록 · 3호 링크 · 작동 영상 모달 · 무료 계산기 (2026-12-25)

2026-12-25 06시 확인 결과 **크몽 1~5호 전부 `판매중`** 전환. 3호(`#960666`) 링크 직결과 함께, 홍보용 변화 5가지를 한 번에 배포했습니다.

1. **`robots.txt` · `sitemap.xml` · Google 서치콘솔 소유확인 파일** — `robots.txt`(Sitemap 라인 포함), `sitemap.xml`(홈 + `margin-calculator.html`), `google45f41c7e2d9a808f.html`(구글 서치콘솔 URL 접두어 속성 `https://junwooan.github.io/by-joonoo/` 소유확인용).
2. **`catalog.js`** — 3호 `seller-margin-dashboard` `kmongUrl: 'https://kmong.com/gig/960666'`(오픈 예정 배지 제거 → 실제 링크). 모든 카드에 `demoVideoUrl` 필드 추가(없으면 `null`), 4호 `settlement-inquiry` → `https://www.youtube.com/shorts/Z5Z95vzyV8w`, 5호 `inquiry-ai-draft` → `https://www.youtube.com/shorts/XzUAn5765xg`(2026-12-25 업로드 25초 작동 화면 데모).
3. **작동 영상(데모 쇼츠) 지연 재생 모달** — 카드의 `▶ 작동 영상 보기` 버튼과 `#demos`의 **LIVE DEMOS · 작동 영상** 스트립(`#video-showcase` → `#video-grid`, `demoVideoUrl` 있는 카드만 자동 표시)에서 클릭할 때만 `https://www.youtube-nocookie.com/embed/<id>?autoplay=1` iframe을 만들어 재생합니다(초기 로드 시 iframe 0개, 닫으면 iframe 제거 · ESC/바깥 클릭 닫기). 문구는 중립적인 `작동 영상 보기`만 사용하고 '유튜브' 홍보 문구는 쓰지 않았습니다.
4. **무료 미끼 웹앱 `margin-calculator.html`** — 딥 네이비+틸 디자인 단독 페이지. 판매가·원가·배송비·수수료율(기본 예시 29,900 / 14,500 / 3,000 / 6.63%) → 실마진·마진율 즉시 계산, 수수료율 빠른 선택 칩 3개, 하단에 `BY joonoo` 정산 자동화(`#974197`) CTA 1개. `color-scheme: only light`, 금지어 0건. 홈페이지 `#calculator` 하단 무료 도구 배너(`#free-tool`)와 푸터 메뉴에서 연결.
5. **문구·버전** — 푸터 `운영 중 · v0.4.3`, 푸터 안전결제 `크몽 (1~5호 판매 중)`, 요금 하단 안내 `정산 자동화(4호)·문의 정리(5호)·셀러 정산 마진 대시보드(3호) 판매 중`, 데모 섹션 소개에 `작동 영상 보기` 안내 추가.
6. **검증** — `tools/verify_v043.py`(로컬): 소스 금지어 0, `demoVideoUrl` 2건, 영상 클릭 시에만 nocookie iframe 생성·ESC 닫기, 3호 링크 새 탭 클릭 → `kmong.com/gig/960666`, 계산기 기본/변경/음수/칩 계산, 1440·390 overflow-x 0, 콘솔 에러 0, `color-scheme: only light`. 증빙 `previews/v043-desktop-video-showcase.png`, `previews/v043-calculator-desktop.png`, `previews/v043-calculator-mobile.png`, `previews/v043-mobile-video-modal.png`, `previews/checks/v043-video-modal-desktop.png`.

## v0.4.2 크몽 4·5호 승인 — 안전결제 링크 직결 (2026-12-24)

크몽 4호 `#974197`(정산 자동화)과 5호 `#974276`(문의 정리)이 2026-12-24 둘 다 `판매 중`으로 승인돼, 카탈로그 카드에 실제 크몽 공개 페이지 링크를 연결했습니다.

1. **`catalog.js`** — 카드 1 정산·엑셀(`settlement-inquiry`) `kmongUrl: 'https://kmong.com/gig/974197'`, 카드 2 문의·AI(`inquiry-ai-draft`) `kmongUrl: 'https://kmong.com/gig/974276'`. 3호(`#960666`)·4번·5번 카드는 아직 크몽 승인 전이라 `kmongUrl: null` → `크몽 안전결제 · 오픈 예정` 배지 유지.
2. **`app.js`** — 승인 카드의 링크는 `<a class="escrow-chip escrow-chip--live" target="_blank" rel="noopener noreferrer">크몽 안전결제 바로가기 ↗</a>`로 렌더링(접근성 `aria-label` 포함).
3. **`styles.css`** — `.escrow-chip--live`를 옅은 테두리 배지에서 진한 틸(`--teal-600`) 버튼으로 바꿔 누를 수 있는 링크임이 바로 보이게 했습니다(호버 시 `--teal-700`).
4. **`index.html` 문구 정리** — 요금 하단 안내 `정산 자동화(4호)·문의 정리(5호) 판매 중 … 카탈로그의 크몽 안전결제 바로가기에서 연결됩니다`, 푸터 `크몽 (4호·5호 판매 중)`, 푸터 버전 `운영 중 · v0.4.2`. 진단 폼의 `정식 오픈 전 로컬 시안` 표현은 `아직 접수 연결 전`으로 다듬었습니다(폼은 그대로 미리보기·비전송).
5. **점검** — `tools/verify_v042.py`(로컬) · `tools/live_check_v042.py`(라이브): 금지어 0, 콘솔 에러 0, 깨진 이미지 0, overflow-x 0(1440·390), `color-scheme: only light` 유지, 승인 카드 버튼 클릭 시 새 탭으로 `https://kmong.com/gig/974197` · `/974276` 열림 확인. 증빙 `previews/v042-desktop-cards.png`, `previews/v042-mobile-cards.png`, `previews/live-v042-cards.png`.

> 참고: 크몽 `my-gigs` 확인 결과 1호 `#957701`·2호 `#957744`·3호 `#960666`은 모두 `승인 전(승인 대기 중, 영업일 7일 이내)`이라 사이트에는 오픈 예정으로 두었습니다.

## v0.4.1 중앙 정렬 히어로 개편 (2026-12-24)

1. **히어로 중앙 정렬 · PC·모바일 둘 다 대시보드 목업 제거** — `#hero`의 오른쪽 `.hero-visual`(브라우저 창 프레임 + 플로팅 배지) 컬럼을 삭제하고 `.hero-inner` 한 컬럼(`max-width: 780px; margin: 0 auto; text-align: center;`)으로 통일했습니다. 버튼 `.hero-actions`·약속 문구 `.hero-trust` 모두 `justify-content: center`, 세로 패딩은 위 `clamp(64px, 9vw, 132px)` 아래 `clamp(64px, 8.5vw, 120px)`로 다시 잡아 데스크톱 1440×900에서 `4 Promises` 스트립이 접힘선 바로 위까지(하단 843px) 올라옵니다. 모바일 390×844에서는 히어로 + `4 Promises`가 한 화면에 들어옵니다.
2. **모바일 화면이 어둡게 보이던 원인 = Android 자동 다크(강제 반전)** — 오빠가 보내 준 모바일 캡처에서 흰색 약속 스트립이 `#1F1F1F`로 바뀌고 틸 포인트가 어둑하게 죽어 보인 것은 사이트 페이드인/opacity/오버레이가 아니라, 다크 모드 폰에서 **인앱 브라우저(Android WebView)의 Auto Dark Theme**가 색을 강제 반전한 것이었습니다(원본 캡처 픽셀: 흰 배경이 `rgb(31,31,31)`). `color-scheme` 선언이 없어 강제 다크 대상이 된 것이므로 `index.html`·`automation.html` `<head>`에 `<meta name="color-scheme" content="only light">`를, `styles.css` `:root`에 `color-scheme: only light;`를 추가해 차단했습니다. CDP `Emulation.setAutoDarkModeOverride`로 같은 조건을 재현해 흰색 유지(`rgb(255,255,255)`)를 검증했습니다(`previews/checks/v041-autodark-mobile.png`).
   - 히어로에는 원래도 `.reveal`·opacity·animation이 없었고, 로드 직후 `opacity: 1`·`transition: none`임을 검증 스크립트로 확인합니다.
3. **`assets/demo-landing.png` 재캡처** — 카탈로그 4번 카드(`원페이지 브랜드 랜딩 제작` · `실제 운영 사례`)가 새 중앙 정렬 히어로와 일치하도록 1440×848 · DSF 1.25 → 1800×1060으로 다시 캡처(`tools/capture_v041.py`).
4. **푸터 버전 `v0.4.1`** — 사용하지 않는 `.hero-visual`/`.hero-float`/`.hero-grid`/`.hero-note`/`.hero-service` CSS를 정리했습니다. `#demos`·`#calculator`·`#diagnostic`·라이트박스 스타일은 그대로입니다.
5. **증빙** — `previews/v041-hero-desktop.png`(1440×900) · `previews/v041-hero-mobile.png`(390×844 @2x) · `previews/checks/v041-autodark-mobile.png`.

## v0.4 웹제작·결합 패키지 추가 (2026-12-24)

1. **카탈로그에 웹·랜딩 상품 2종 추가** (`catalog.js` — 기존 크몽 3·4·5호 3장의 조건은 그대로)
   - `one-page-landing` — `원페이지 브랜드 랜딩 제작` · 웹·랜딩 · `190,000원~` / `3일` / `수정 1회` · 배지 `실제 운영 사례` · 이미지 `assets/demo-landing.png`(BY joonoo 실제 히어로 화면 캡처 — 가상 고객 사이트 아님) · `status: 'coming'` · `크몽 안전결제 · 오픈 예정`
   - `web-automation-bundle` — `자동화 + 전용 웹 폼 결합 패키지` · 웹·랜딩 · `390,000원~` / `7일` / `수정 2회` · 배지 `예시 구성` · 이미지 `assets/demo-inquiry.png` 재사용(가상 샘플 데이터) · `status: 'coming'` · `크몽 안전결제 · 오픈 예정`
   - `status: 'coming'` 카드도 이미지가 있으면 화면을 보여 주고, 인덱스 줄에 `오픈 예정` 필을 붙입니다. 이미지가 없을 때만 `데모 이미지 준비 중` 자리표시가 나옵니다.
2. **`웹·랜딩` 필터 탭 추가** — 탭 6개(`전체 5 · 정산·엑셀 1 · 문의·AI 1 · 대시보드 1 · 웹·랜딩 2 · n8n·Make 0`). 390px 모바일에서 `flex-wrap`으로 2줄에 깔끔하게 들어가며 잘림이 없습니다(`previews/v04-mobile-filter.png`).
3. **솔루션 섹션(`#solutions`) 균형 수정** — 제목·소개를 `반복 업무는 자동화로, 브랜드는 웹 랜딩으로.`로 바꾸고, 04번 와이드 카드 `원페이지 랜딩 · 전용 웹 폼`을 추가했습니다.
4. **견적 계산기 확장** — 업무 유형에 `원페이지 랜딩 제작`(`190,000~290,000원` · 3~5일 · 수정 1~2회, STANDARD)과 `자동화 + 전용 웹 폼`(`390,000~590,000원` · 7~10일 · 수정 2~3회, STANDARD) 추가.
   - 유형별로 두 번째 항목의 이름·선택지가 바뀝니다: 랜딩은 `랜딩 구성`(1페이지 기본 / 섹션 확장 / 폼·예약 연동), 결합은 `결합 범위`(기본 구성 / 앱 1~2개 연동 / 앱 3개 이상 연동).
   - 진단 폼 Q1에 `웹 랜딩·전용 폼` 칩 추가 — 두 신규 유형 모두 이 칩으로 자동 체크됩니다.
5. **메타·문구 정리** — 메타 설명·OG/Twitter 설명에 웹 랜딩·전용 웹 폼을 추가. `og:url`·`og:image`·`twitter:image`·`canonical`은 그대로 절대 HTTPS URL. `#demos` 안내·하단 고지도 `실제 운영 사례`(자사 사이트)와 가상 샘플 데모를 구분하도록 수정. 푸터 버전 `v0.4`.

## v0.3.1 최종 마감 (2026-12-24)

1. **카탈로그 카드 조건을 실제 크몽 등록 조건과 일치** — `catalog.js`의 세 카드가 실제 등록한 크몽 3·4·5호 조건(STANDARD 패키지 기준)과 같아졌습니다.
   - 정산 자동화(4호 `#974197`): `149,000원~` · `3일` · `수정 1회` (DELUXE 249,000원/5일/2회 · PREMIUM 390,000원/10일/3회)
   - 문의 자동화(5호 `#974276`): `119,000원~` · `2일` · `수정 1회` (DELUXE 189,000원/4일/2회 · PREMIUM 249,000원/6일/3회)
   - 엑셀 대시보드(3호 `#960666` · 자료·템플릿): `35,000원~` · `즉시 다운로드` · `7일 내 수정본` (DELUXE 59,000원 · PREMIUM 89,000원, 2027-01-05부터 정가 39,000/69,000/99,000원)
   - 견적 계산기도 같은 기준으로 맞췄습니다 — 문의·AI 초안은 119,000원/2일/수정 1회부터 시작, 손익·마진 대시보드는 엑셀 템플릿 3종(STANDARD 35,000 · DELUXE 59,000 · PREMIUM 89,000원, 결제 즉시 다운로드)으로 안내하며, 템플릿 선택 시 급행(우선 제작) 옵션은 비활성화됩니다. 카드 시작가·계산기 기준을 설명하는 각주를 요금·계산기에 한 줄씩 추가했습니다.
2. **모바일 필터 탭 잘림 수정** — `≤640px`에서 `.filter-tabs`를 가로 스크롤 대신 `flex-wrap: wrap`(gap 6px, 34px 높이·12.5px 글자)으로 바꿔 `전체 · 정산·엑셀 · 문의·AI · 대시보드 · n8n·Make` 5개 탭이 390px 화면에서도 한 번에 모두 보입니다(가로 스크롤·오른쪽 잘림 없음).
3. **브랜드 파비콘 + 공유 메타(OG/Twitter)** — `assets/favicon.png`(64×64) · `assets/apple-touch-icon.png`(180×180) · `assets/favicon.svg` · `assets/og-image.png`(1200×630)를 생성해 `index.html` `<head>`에 연결했습니다. 생성 스크립트는 `tools/build_brand_assets.py`.
   - **배포 후 할 일**: `index.html`의 `og:image` · `twitter:image`를 `assets/og-image.png` 상대경로에서 실제 도메인의 **절대 HTTPS URL**(예: `https://<도메인>/assets/og-image.png`)로 바꿔 주세요. Open Graph는 상대경로를 지원하지 않는 플랫폼이 많습니다.

v0.3에서는 오빠가 요청한 4가지 고도화를 모두 반영했습니다:

1. **데이터 분리(`catalog.js`) + 카테고리 필터 탭** — 데모/상품 카드가 `catalog.js` 배열에서 자동 렌더링. `전체 · 정산·엑셀 · 문의·AI · 대시보드 · n8n·Make` 탭 전환, 빈 카테고리는 상담 안내 빈 상태 카드.
2. **견적 계산기(`#calculator`) → 무료 진단 폼 자동 채움** — 업무 유형 · 연동 앱/파일 수 · 희망 일정을 고르면 추천 패키지/예상 금액 범위/예상 기간이 즉시 갱신. `이 조건으로 무료 1차 진단 신청 →`을 누르면 `#diagnostic`으로 부드럽게 이동해 업무 유형 선택 + 메모 자동 입력 + 카드 하이라이트.
3. **데모 이미지 라이트박스(확대) + 예시 흐름 비교** — 이미지 클릭 → 전체 화면 모달(ESC · × · 바깥 클릭 닫기, 확대 토글). `수작업 흐름` ↔ `자동화 흐름` 세그먼트 토글 비교.
4. **디자인 정리** — 데모 PNG 안의 이전 라벨을 `BY joonoo`로 교체(원본 백업 `assets/orig/`), 모바일 레이아웃 대폭 압축(13,222px → 9,972px), 상단 2px 틸 읽기 진행 바.

## 파일 구성

```
deliverables/brand-site/
├─ index.html          v0.5.0 메인 홈 (히어로 · 4 Promises · 정예 3대장 요약 · 작동 데모 3 · 페이지 연결 3카드)
├─ solutions.html      v0.5.0 상품 상세 (벤토 · 카탈로그 필터 6탭 · 요금 3단 · 예상 견적 계산기)
├─ guide.html          v0.5.0 진행 절차 · 3·4·5호 3단계 사용법 · 보안/계약 · FAQ 5 (FAQPage JSON-LD)
├─ diagnostic.html     v0.5.0 무료 1차 진단 전용 폼 (Q1~Q5 · 쿼리스트링 프리필)
├─ catalog.js          ★ 상품/데모 카탈로그 데이터 (여기만 고치면 카드가 자동 반영)
├─ automation.html     이전 주소 → index.html 리다이렉트 (#portfolio → #demos 매핑)
├─ margin-calculator.html  v0.4.3 무료 「스마트스토어 수수료·실마진 10초 계산기」 단독 페이지
├─ robots.txt          v0.4.3 검색엔진 크롤러 안내 + Sitemap 라인
├─ sitemap.xml         v0.5.0 홈 + solutions + guide + diagnostic + margin-calculator (5 URL)
├─ google45f41c7e2d9a808f.html  Google 서치콘솔 URL 접두어 속성 소유확인 파일
├─ styles.css          디자인 토큰 · 레이아웃 · 반응형 (1440 / 1040 / 760 / 640)
├─ app.js              카탈로그 렌더·필터 · 계산기 · 라이트박스 · 흐름 토글 · 메뉴 · FAQ · 진단 폼
├─ assets/
│  ├─ logo.png              원본 로고 (1024×1024)
│  ├─ logo-mark.png         로고 모노그램 크롭 (헤더·푸터용, 555×555)
│  ├─ favicon.png           파비콘 (64×64 · BJ 모노그램)
│  ├─ favicon.svg           SVG 파비콘 (64px PNG 내장, 외부 참조 없음)
│  ├─ apple-touch-icon.png  iOS 홈 화면 아이콘 (180×180)
│  ├─ og-image.png          Open Graph / Twitter 공유 카드 (1200×630 · #0B1120 + #14B8A6)
│  ├─ demo-landing.png      v0.4.1: BY joonoo 중앙 정렬 히어로 실제 화면 캡처 (1800×1060 · 실제 운영 사례)
│  ├─ demo-settlement.png   정산 문의 3건 분류·답장 초안·구글시트 적재 데모 (가상 샘플 데이터)
│  ├─ demo-inquiry.png      폼·메일 문의 3건 분류·우선순위·답장 초안 데모 (가상 샘플 데이터)
│  ├─ demo-dashboard.png    셀러 손익·마진 엑셀 대시보드 데모 (가상 샘플 데이터)
│  └─ orig/                 v0.2 원본 데모 PNG 백업 (라벨 교체 전)
├─ previews/
│  ├─ v041-hero-desktop.png      (1440×900) v0.4.1 중앙 정렬 히어로 접힘선 위 증빙
│  ├─ v041-hero-mobile.png       (390×844 @2x) v0.4.1 모바일 히어로 + 4 Promises 증빙
│  ├─ v04-desktop-cards.png      (1440px) v0.4 카탈로그 카드 5장 + 필터 탭 6개
│  ├─ v04-mobile-filter.png      (390px @2x) v0.4 모바일 필터 탭 6개 줄바꿈 확인
│  ├─ v03-desktop.png            (1440px, 전체 페이지)
│  ├─ v03-mobile.png             (390px @2x, 전체 페이지 · 9,972px)
│  └─ checks/
│     ├─ v041-autodark-mobile.png       (390px) 자동 다크(강제 반전) 조건에서도 라이트 팔레트 유지 확인
│     ├─ v031-mobile-filter.png         (390px) 5개 필터 탭 전부 노출 확인
│     ├─ v031-desktop-cards.png         (1440px) 카드별 시작가·기간·수정 반영 확인
│     ├─ v03-calculator-and-filter.png  필터 빈 상태 + 계산기 결과 (합성)
│     ├─ v03-lightbox-open.png          라이트박스 열림 (1440)
│     ├─ v03-lightbox-mobile.png        라이트박스 열림 (390)
│     ├─ v03-filter-empty.png           n8n·Make 빈 상태 카드
│     ├─ v03-calculator.png             계산기 결과 카드
│     ├─ v03-flow-auto.png              예시 흐름 비교 — 자동화 흐름
│     ├─ v03-diagnostic-carried.png     계산기 → 진단 폼 자동 채움
│     └─ mobile-menu-open.png           모바일 메뉴 열림
└─ tools/
   ├─ capture_previews.py    Playwright(헤드리스 Chromium) 캡처 + 인터랙션·금지어 점검 스크립트
   ├─ verify_v031.py         v0.3.1 점검 — 모바일 필터 탭 5개 노출·카드 스펙·OG 메타·계산기 템플릿 모드 + 체크 이미지 캡처
   ├─ capture_v041.py       v0.4.1 캡처 — demo-landing.png(1800×1060) + 히어로 증빙 2장
   ├─ verify_v041.py        v0.4.1 점검 — 중앙 정렬·목업 제거·즉시 opacity 1·접힘선·자동 다크 차단·회귀 점검
   ├─ verify_v04.py          v0.4 점검 — 카드 5장·탭 6개(390px 잘림 없음)·신규 계산기 유형·자동 채움·금지어 스캔 + 증빙 스크린샷
   ├─ verify_v045.py         v0.4.5 점검 — Q5 연락처·신청 전 안내(4단계·보안·FAQ)·JSON-LD·모바일 바
   ├─ live_check_v045.py     v0.4.5 라이브 점검 — 실접수 1건 + 라이브 스크린샷 2장
   └─ build_brand_assets.py  파비콘·apple-touch-icon·og-image 생성 스크립트 (Pillow)
```

## `index.html` 섹션 순서 (앵커 내비)

| # | 섹션 | id | 내용 |
|---|---|---|---|
| 0 | 스티키 헤더 + 읽기 진행 바 | — | `BY joonoo` 로고 + `솔루션 · 데모 · 요금 · 진행 절차 · 계산기 · FAQ` + `무료 1차 진단` CTA · 상단 2px 틸 진행 바 |
| 1 | 다크 히어로 | — | "반복 업무를 버튼 하나로, 팀의 시간을 돌려드립니다." / CTA 2개 / 중앙 정렬 한 컬럼 (v0.4.1 — 대시보드 목업 제거) |
| 2 | 약속 스트립 | — | 추가비용 없음 · 14일 동일 오류 무상 수정 · 자동 발송 금지 · 그림 매뉴얼 동봉 |
| 3 | 솔루션 벤토 | `#solutions` | 01 정산·데이터 자동화 / 02 문의 분류·AI 답장 초안 / 03 손익·마진 대시보드 / 04 원페이지 랜딩·전용 웹 폼 (v0.4) |
| 4 | 작동 데모 카탈로그 | `#demos` | **필터 탭** + **`catalog.js` 동적 카드 그리드** + **예시 흐름 비교(수작업↔자동화)** + 빈 상태 카드 |
| 5 | 요금 3단 | `#pricing` | 기본 50,000원~ / 표준 149,000원~(추천·다크) / 고급 290,000원~ + 구독료·금액·상품별 시작가 각주 + **크몽 안전결제 안내 한 줄** (모바일: `포함 범위 보기` 접기/펼치기) |
| 6 | 진행 절차 | `#process` | 샘플 공유 → 무료 1차 진단 → 제작·시연 확인 → 납품·14일 A/S |
| 7 | **견적 계산기** | `#calculator` | 업무 유형 × 연동 앱/파일 수 × 희망 일정 → 추천 패키지 · 예상 금액 범위 · 예상 기간 · `이 조건으로 무료 1차 진단 신청` |
| 7b | **신청 전 안내 (v0.4.5)** | `#start-guide` | 4단계 진행 절차 · 보안·계정 안심 3줄 · `<details>` FAQ 5문항 |
| 8 | 무료 1차 진단 | `#diagnostic` | 다크 배경 + 화이트 폼 카드, Q1~Q5 입력 → Google Forms 실접수(Q5 회신 연락처 필수) |
| 9 | FAQ | `#faq` | 5문항 아코디언 |
| 10 | CTA 밴드 | — | "어디서부터 줄일지 모르겠다면," → `#diagnostic` |
| 11 | 푸터 | — | `© 2026 BY joonoo` · 개인정보 안내 · `안전결제 · 크몽 (1~5호 판매 중)` 한 줄 · `v0.4.5` |

---

## ★ 새 크몽 상품/데모 추가하기 (1분)

크몽 6~10호가 나오면 **`catalog.js` 배열에 객체 1개만 추가**하면 됩니다. `index.html`은 건드릴 필요 없습니다.

1. **이미지 준비** — 데모 스크린샷(권장 1800×1060, `가상 샘플 데이터` 라벨 포함)을 `assets/`에 복사합니다. 예: `assets/demo-kmong06.png`
2. **`catalog.js` 열기** — 파일 맨 아래 주석에 있는 복사용 템플릿을 복사해 `window.BYJOONOO_CATALOG = [ ... ]` 배열의 마지막 `]` 앞에 붙여넣고 값만 바꿉니다.
3. **필드 설명**

| 필드 | 설명 |
|---|---|
| `id` | 고유값 (영문 소문자·숫자·하이픈). 앵커/접근성 id에 사용 |
| `category` | `'정산·엑셀'` \| `'문의·AI'` \| `'대시보드'` \| `'웹·랜딩'` \| `'n8n·Make'` 중 하나 — 필터 탭과 자동 매칭 |
| `title` / `subtitle` | 카드 제목 / 한 줄 부제 |
| `summary` | 카드 본문 2~4문장 (실제 돌려 본 내용만, 과장 없이) |
| `features` | 불릿 배열 3개 권장 (모바일에서 `자세히 보기`로 펼침) |
| `image` / `imageWidth` / `imageHeight` / `imageAlt` | 이미지 경로·원본 픽셀 크기(비율 유지)·대체 텍스트 |
| `windowUrl` / `caption` | 창 상단 주소 표시줄 문구 / 이미지 아래 캡션 |
| `meta` | 카드 하단 메타 (예: `로컬 시뮬레이션 · 가상 샘플 데이터 · 2027.01.05`) |
| `priceFrom` / `duration` / `revisions` | 카드 스펙 3칸 (`149,000원~` / `3일` / `수정 1회`) — 실제 크몽 등록 조건(기본 패키지 기준)과 동일하게 유지 |
| `demoBadge` | 샘플 라벨 (기본 `가상 샘플 데이터`) |
| `kmongUrl` | `null`이면 `크몽 안전결제 · 오픈 예정` 배지 → **승인 후 URL을 넣으면 자동으로 실제 링크(`<a target="_blank">`)로 전환** |
| `status` | `'ready'` 공개 데모 / `'coming'` 오픈 예정 카드 (이미지가 있으면 화면 표시 + `오픈 예정` 필) |

4. **카테고리 동작 메모**
   - `'n8n·Make'`는 현재 상품이 0개라 `맞춤 연동 세팅 상담 가능 — 샘플 파일 확인 후 설계` + `계산기에서 예상 견적 보기 →` 빈 상태 카드가 표시됩니다. 여기에 첫 상품을 넣으면 빈 상태 대신 실제 카드가 나옵니다.
   - **새 카테고리**를 만들려면 `app.js`의 `EMPTY_STATES`(빈 상태 문구)와 `index.html`의 `.filter-tab` 버튼에 한 줄씩 추가하면 됩니다. 탭 개수(`.tab-count`)는 `catalog.js`를 보고 자동 계산됩니다.
5. **확인** — 브라우저에서 `index.html` 새로고침 → `README` 아래 "미리보기 다시 만들기" 명령으로 캡처·점검까지 한 번에.

## 견적 계산기 로직 (`app.js`의 `CALC_TYPES`)

| 업무 유형 | 1~2개 | 3~5개 | 6개 이상 |
|---|---|---|---|
| 정산·엑셀 취합 | 기본 `50,000~100,000원` · 1~2일 · 수정 1회 | 표준 `149,000~249,000원` · 3~5일 · 수정 1~2회 | 고급 `290,000~450,000원` · 7~10일 · 수정 3회 |
| 문의 분류·AI 초안 | 표준 `119,000~189,000원` · 2~4일 · 수정 1~2회 | 표준 `189,000~249,000원` · 4~6일 · 수정 2~3회 | 고급 `290,000~390,000원` · 7~10일 · 수정 3회 |
| 손익·마진 대시보드 (엑셀 템플릿) | STANDARD `35,000원` · 즉시 다운로드 · 7일 내 수정본 | DELUXE `59,000원` · 즉시 다운로드 · 7일 내 수정본 | PREMIUM `89,000원` · 즉시 다운로드 · 7일 내 수정본 |
| 다중 앱 연동(n8n·Make) | 고급 `290,000~350,000원` · 7~10일 · 수정 3회 | 고급 `350,000~450,000원` · 7~10일 · 수정 3회 | 고급 `450,000원~` (맞춤 설계) · 10~14일 · 수정 3회 |
| 원페이지 랜딩 제작 (v0.4) | STANDARD `190,000~290,000원` · 3~5일 · 수정 1~2회 (1페이지 기본) | DELUXE `290,000~390,000원` · 5~7일 · 수정 2~3회 (섹션 확장) | PREMIUM `390,000~490,000원` · 7~10일 · 수정 3회 (폼·예약 연동) |
| 자동화 + 전용 웹 폼 (v0.4) | STANDARD `390,000~590,000원` · 7~10일 · 수정 2~3회 (기본 구성) | DELUXE `590,000~790,000원` · 10~14일 · 수정 3회 (앱 1~2개 연동) | PREMIUM `790,000원~` (맞춤 설계) · 14~20일 · 수정 3회 (앱 3개 이상) |

- 정산·문의 범위는 크몽 4호·5호의 실제 등록 조건(STANDARD 149,000원/3일/1회 · 119,000원/2일/1회, DELUXE·PREMIUM으로 갈수록 기간·수정 횟수 증가)을 그대로 반영했습니다. 카탈로그 카드의 시작가도 같은 STANDARD 기준입니다.
- 손익·마진 대시보드 유형을 고르면 규모 옵션이 `템플릿 구성`(STANDARD 7시트 / DELUXE 11시트 / PREMIUM 15시트)으로 바뀌고, 결제 즉시 다운로드되는 디지털 템플릿이라 급행(우선 제작) 선택이 비활성화됩니다.
- **급행(우선 제작)** 선택 시: 금액 +20~30% (만원 단위 반올림), 기간 약 40% 단축 기준의 추정치로 바뀌고 그 사실을 결과 카드에 함께 표시합니다.
- 하단 고정 문구: `참고용 추정 범위입니다 · 샘플 파일 확인 후 확정 견적을 무료로 안내드립니다` / `외부 구독료(Make·AI API 등)는 고객 계정 기준 별도 안내`.
- **진단 폼 자동 채움**: 업무 유형에 맞는 Q1 선택지를 체크하고, 메모에
  `[계산기] 업무: … · 연동 앱/파일: … · 일정: … · 추천: … · 예상 … / … (참고용 추정)`
  한 줄을 입력(이미 다른 메모가 있으면 줄바꿈으로 추가)한 뒤 `#diagnostic`으로 스크롤하고 폼 카드를 2.2초간 틸 링으로 강조합니다.
- 값/문구를 바꾸려면 `app.js`의 `CALC_TYPES`·`CALC_TIER_META`·`SCALE_LABELS`·`RUSH_LABELS`만 수정하면 됩니다.

## 라이트박스 · 예시 흐름 비교

- **라이트박스**: 카탈로그 카드의 스크린샷(또는 `크게 보기 ↗` 라벨)을 클릭 → `#lightbox` 모달. `확대` 버튼 또는 이미지 클릭으로 확대 ↔ 원래 크기(모바일 확대 시 340%로 스크롤), `×` · 바깥 클릭 · `ESC`로 닫힘. 열려 있는 동안 배경 스크롤 잠금, 닫으면 원래 버튼으로 포커스 복귀.
- **예시 흐름 비교**: `#demos`의 카탈로그 아래에 있는 다크 카드. `수작업 흐름`(파일 개별 열기 → 열 순서 수동 정리 → 복붙 취합 → 오류 육안 확인) ↔ `자동화 흐름`(폴더·메일 자동 감지 → 규칙 기반 변환·분류 → 시트 자동 적재 → 예외 분리 기록) 세그먼트 토글. **절감률(%) 같은 수치는 넣지 않았고** "일반적인 예시 흐름" 각주를 붙였습니다.

## 데모 이미지 라벨 교체 (`assets/orig/`)

- `assets/demo-settlement.png` · `assets/demo-inquiry.png`의 상단·하단에 박혀 있던 이전 라벨 표기를 `BY joonoo`로 교체했습니다 (Pillow로 원본과 같은 배경 `#14263D`, 같은 폰트·크기·색으로 그 자리만 다시 그려 이음새 없음).
- 교체 전 원본은 `assets/orig/`에 그대로 보관. `deliverables/kmong/` 아래 원본 빌드 스크립트·산출물은 손대지 않았습니다.
- `demo-dashboard.png`는 원래 라벨이 없어 그대로 두었습니다.

## 디자인 기준

- 색: 딥 슬레이트 네이비 `#0B1120` / 크리스프 틸 `#14B8A6`·`#2DD4BF` / 오프화이트 `#F8FAFC` / 헤어라인 `#E2E8F0`
- 타이포: Pretendard Variable(CDN) → Noto Sans KR → 시스템 한글 폰트 폴백. 영문·숫자 라벨은 JetBrains Mono
- 카드: 1px 헤어라인 + 은은한 그림자, 호버 시 4px 부상. 스크린샷은 모두 상단 크롬 바가 있는 '브라우저 창' 프레임
- 모션: 스크롤 리빌(IntersectionObserver, JS 없으면 콘텐츠 그대로 노출), `prefers-reduced-motion` 존중
- 모바일(≤640px) 압축: 섹션 패딩 36px, 약속 스트립 2×2, 카탈로그 카드 접힘(`자세히 보기`), 가격 카드 `포함 범위 보기` 접힘, 진행 절차 2×2, 흐름 비교 2×2, 계산기 결과 2열 압축

## 정직성·제약 준수

- **외부 플랫폼 명칭 0건**: 소스 스캔(`tools/capture_previews.py`)으로 확인 — `index.html · catalog.js · app.js · styles.css · automation.html · README.md` 모두 0
- **크몽**: 안전결제 에스크로 선택지로만 표기 — 요금 하단 안내 줄, 카탈로그 카드별 `크몽 안전결제 바로가기 ↗`(승인된 4·5호) 또는 `크몽 안전결제 · 오픈 예정` 배지(나머지), 푸터 한 줄. 홍보 카드·배너 없음
- 가짜 수치·후기·별점·절감률(%) 없음. 모든 데모 이미지·수치에는 `가상 샘플 데이터` 라벨, 흐름 비교는 `예시 흐름` 라벨
- 업무 범위 밖 소재 없음. 개인 전화번호·이메일·주소 미노출
- 폼·계산기·라이트박스 모두 로컬에서만 동작. 네트워크 요청·저장 없음
- 외부 요청은 폰트 CDN뿐 (외부 링크·스크립트 없음)

## 정식 오픈 전 채울 것

1. **크몽 서비스 URL** — 2026-12-24 4호 `#974197`·5호 `#974276` 승인 후 `kmongUrl` 연결 완료(카드 버튼 자동 전환) · 1호 `#957701`·2호 `#957744`·3호 `#960666`은 승인 후 각각 `kmongUrl`에 URL을 넣으면 같은 버튼으로 바뀝니다. 요금 하단 `.escrow-note`와 푸터 `.footer-escrow-item` 문구도 승인 현황에 맞춰 갱신됨
2. ~~OG 이미지 절대 URL~~ — **완료(2026-12-24 GitHub Pages 배포)**: `og:image`·`og:image:secure_url`·`twitter:image` = `https://junwooan.github.io/by-joonoo/assets/og-image.png`, `og:url`·`canonical` = `https://junwooan.github.io/by-joonoo/`. 커스텀 도메인을 붙이면 이 다섯 곳만 새 도메인으로 교체
3. **진단 폼 엔드포인트** — `app.js` submit 핸들러의 `preventDefault`를 구글시트/메일 연동으로 교체
4. **도메인·호스팅** — 2026-12-24 무료 배포 완료: GitHub Pages `https://junwooan.github.io/by-joonoo/` (저장소 `github.com/JunWooAn/by-joonoo`, Public · `main` / root, 0원). 배포 파일은 `index.html`·`styles.css`·`app.js`·`catalog.js`·`automation.html`·`assets/`(전체 9개, `orig/` 제외). 커스텀 도메인 확정 시 Pages 설정에서 연결

## 미리보기 다시 만들기

```bash
cd /workspace
LD_LIBRARY_PATH=/workspace/.cache/syslibs/usr/lib/x86_64-linux-gnu \
PLAYWRIGHT_BROWSERS_PATH=/workspace/.cache/pw-browsers \
TMPDIR=/workspace/.cache/tmp \
python3 deliverables/brand-site/tools/capture_previews.py
```

스크립트가 자동 점검하는 항목:
- 데스크톱(1440)·모바일(390@2x) 전체 캡처 높이, `overflow-x == 0`, 콘솔 에러 0
- 카탈로그 3장 렌더 · 탭 카운트 · `전체/정산·엑셀/문의·AI/대시보드/n8n·Make` 필터 전환 · n8n·Make 빈 상태 카드 문구·버튼
- 계산기 초기값 및 유형·규모·급행 전환별 추천 패키지/금액/기간 · `이 조건으로 무료 1차 진단 신청` → Q1 체크·메모 자동 입력·`#diagnostic` 스크롤·카드 하이라이트
- 라이트박스 열림/이미지/캡션/스크롤 잠금 · 확대 토글 · ESC · × · 바깥 클릭 닫기 · 모바일 라이트박스
- 예시 흐름 비교 토글 (`수작업 ↔ 자동화`)
- FAQ 아코디언 · 내비 스크롤스파이 · 크몽 안내 위치
- 모바일: 카탈로그 `자세히 보기` 접힘/펼침 · 가격 `포함 범위 보기` 접힘/펼침 · 모바일 메뉴
- 금지어 스캔(플랫폼 명칭 5종 · 업무 범위 밖 소재 · 전화번호/이메일 패턴 · 가짜 %)와 크몽 언급 위치 출력

v0.4.1 점검(중앙 정렬 히어로 · 목업 제거 · 즉시 opacity 1 · 4 Promises 접힘선 · 자동 다크 차단 · 카탈로그/계산기/라이트박스 회귀):

```bash
cd /workspace
LD_LIBRARY_PATH=/workspace/.cache/syslibs/usr/lib/x86_64-linux-gnu \
PLAYWRIGHT_BROWSERS_PATH=/workspace/.cache/pw-browsers \
TMPDIR=/workspace/.cache/tmp \
python3 deliverables/brand-site/tools/verify_v041.py
```

v0.4.2 점검(승인 카드 크몽 링크 직결 · 클릭 시 새 탭 · 금지어 0 · 회귀):

```bash
cd /workspace
LD_LIBRARY_PATH=/workspace/.cache/syslibs/usr/lib/x86_64-linux-gnu \
PLAYWRIGHT_BROWSERS_PATH=/workspace/.cache/pw-browsers TMPDIR=/workspace/.cache/tmp \
python3 deliverables/brand-site/tools/verify_v042.py
# 라이브(GitHub Pages) 검증 + previews/live-v042-cards.png 캡처
python3 deliverables/brand-site/tools/live_check_v042.py
```

v0.4 점검(카드 5장 · 탭 6개 · 390px 잘림 없음 · 신규 계산기 유형 2종 · 자동 채움 · 증빙 캡처):

```bash
cd /workspace
LD_LIBRARY_PATH=/workspace/.cache/syslibs/usr/lib/x86_64-linux-gnu \
PLAYWRIGHT_BROWSERS_PATH=/workspace/.cache/pw-browsers \
TMPDIR=/workspace/.cache/tmp \
python3 deliverables/brand-site/tools/verify_v04.py
```

v0.3.1 점검(모바일 탭 5개 전부 뷰포트 안 · 카드 스펙 · OG/Twitter 메타 · 계산기 템플릿 모드):

```bash
cd /workspace
LD_LIBRARY_PATH=/workspace/.cache/syslibs/usr/lib/x86_64-linux-gnu \
PLAYWRIGHT_BROWSERS_PATH=/workspace/.cache/pw-browsers \
TMPDIR=/workspace/.cache/tmp \
python3 deliverables/brand-site/tools/verify_v031.py
```

브랜드 자산(파비콘·apple-touch-icon·og-image) 재생성:

```bash
python3 deliverables/brand-site/tools/build_brand_assets.py
```
