/* ==========================================================================
   BY joonoo — 정예 3~10호 라인업 카탈로그 (v1.0.0)
   --------------------------------------------------------------------------
   이 파일 하나만 고치면 홈(index.html)·솔루션(solutions.html)의
     · 혜택 비교표 (#compare-rows)
     · 상품 카드 그리드 (#catalog-grid)
     · 작동 영상 스트립 (#video-grid)
   가 모두 자동으로 다시 그려집니다.

   필드
   - no            : 호수 ('3' ~ '10')
   - id            : 고유값 (영문 소문자·숫자·하이픈)
   - status        : 'live'  = 판매중 (kmongUrl 필수) / 'ready' = 출시 준비 완료 (미등록 · 사전 문의)
   - kind          : 한 줄 분류 (예: '대시보드 · 엑셀 템플릿')
   - title         : 상품 이름
   - subtitle      : 한 줄 부제
   - audience      : 이런 분께
   - outcome       : 이렇게 바뀝니다 (반복 업무 → 결과)
   - features[]    : 핵심 포인트 (3~4개)
   - guide         : 동봉 가이드 표기
   - tiers[]       : 3단 가격 { label, price, meta }
   - priceFrom     : 시작가 표기 (비교표·카드용)
   - priceNote     : 가격 각주 (선택)
   - benefit       : 한정 혜택 (선택)
   - kmongUrl      : 판매중 상품의 크몽 안전결제 URL (status 'live' 일 때만)
   - inquiryTask   : 출시 준비 상품의 사전 문의 시 무료 진단 Q1 선택값
   - inquiryNote   : 출시 준비 상품의 사전 문의 메모
   - image / imageWidth / imageHeight / imageAlt / windowUrl / caption
   - demoBadge     : 이미지 라벨 (기본 '가상 샘플 데이터')
   - demoVideoUrl / demoVideoLabel / demoVideoDur / demoVideoOrder (공개된 영상만)
   ========================================================================== */

window.BYJOONOO_CATALOG = [
  {
    no: '3',
    id: 'seller-margin-dashboard',
    status: 'live',
    kind: '대시보드 · 엑셀 템플릿',
    title: '2027 스마트스토어·쿠팡 셀러 정산 마진 대시보드',
    subtitle: '주문내역을 붙여 넣으면 수수료·배송비·매입원가·실마진·월별 손익까지 한 파일에서 자동 계산',
    audience: '스마트스토어·쿠팡 1인 셀러 · 엑셀로 정산과 마진을 직접 관리하고 싶은 분',
    outcome: '주문·비용 입력 → 실마진·월별 손익·상품별 순이익 차트가 자동으로 채워집니다',
    features: [
      '3단계 사용법 + 사용가이드 PDF 6쪽 · 그림 미리보기 9장',
      '스마트스토어 Npay 등급표·쿠팡 카테고리 요율이 내장된 수수료율 마스터',
      '월별 매출·순이익, 누적 순이익, 상품별 순이익 상위 8개, 채널별 기여이익 차트',
      '매크로 없음 — 엑셀 2016 이상·구글시트에서 동작 (부가세관리 시트는 DELUXE 이상)'
    ],
    guide: '사용가이드 PDF 6쪽 · 그림 미리보기 9장',
    tiers: [
      { label: 'STANDARD', price: '35,000원', meta: '엑셀 7시트 · 즉시 다운로드' },
      { label: 'DELUXE', price: '59,000원', meta: '엑셀 11시트 · 세금 가이드' },
      { label: 'PREMIUM', price: '89,000원', meta: '엑셀 15시트 · 재고·가격 가이드' }
    ],
    priceFrom: '35,000원~',
    priceNote: '런칭 기간 한정가 · 2027-01-05부터 정가 39,000 / 69,000 / 99,000원',
    benefit: '첫 3명 한정 — 1:1 세팅 체크리스트 PDF 2쪽 + 질문 1회 답변',
    kmongUrl: 'https://kmong.com/gig/960666',
    image: 'assets/demo-dashboard.png',
    imageWidth: 1754,
    imageHeight: 1241,
    imageAlt: '연간 상품매출·순이익 핵심 지표와 월별 매출·누적 순이익, 비용 구조, 상품별 순이익 상위 8개, 채널별 매출과 기여이익 차트가 담긴 엑셀 대시보드 미리보기 (가상 샘플 데이터)',
    windowUrl: 'demo · 셀러 손익·마진 대시보드',
    caption: '대시보드 미리보기 — 모든 수치는 가상 샘플 데이터입니다',
    demoBadge: '가상 샘플 데이터',
    demoVideoUrl: 'https://www.youtube.com/shorts/FsaR_M-6Hfw',
    demoVideoLabel: '셀러 대시보드 26초 데모',
    demoVideoDur: '26초',
    demoVideoOrder: 1,
    meta: '엑셀 대시보드 미리보기 · 가상 샘플 데이터 · 2026.12'
  },
  {
    no: '4',
    id: 'settlement-automation',
    status: 'live',
    kind: '정산·엑셀 자동화 세팅',
    title: '스마트스토어·쿠팡 정산 자동화 세팅',
    subtitle: '주문·정산 파일을 구글시트로 자동 적재하고, 문의 분류·답장 초안까지 한 흐름으로 정리',
    audience: '매주 정산 파일을 손으로 옮기는 1인·소규모 셀러와 운영 담당자',
    outcome: '정산·주문 취합과 문의 정리가 1시간 → 5분 수준 (파일 양식·문의량에 따라 달라질 수 있음)',
    features: [
      '3단계 사용법 + 그림 매뉴얼 PDF 11쪽',
      'STANDARD: 단일 채널 주문·정산 자동 적재 1개 흐름 + 신규 건 알림',
      'DELUXE 이상: 2채널 적재 + 문의 분류·답장 초안(발송 안 함) + 오류 알림',
      '자동 발송 0건 · 14일 동일 원인 오류 무상 케어'
    ],
    guide: '그림 매뉴얼 PDF 11쪽',
    tiers: [
      { label: 'STANDARD', price: '149,000원', meta: '3일 · 수정 1회' },
      { label: 'DELUXE', price: '249,000원', meta: '5일 · 수정 2회' },
      { label: 'PREMIUM', price: '390,000원', meta: '10일 · 수정 3회' }
    ],
    priceFrom: '149,000원~',
    kmongUrl: 'https://kmong.com/gig/974197',
    image: 'assets/demo-settlement.png',
    imageWidth: 1800,
    imageHeight: 1060,
    imageAlt: '스마트스토어·쿠팡 정산 관련 문의 3건이 자동 처리 흐름을 거쳐 구글시트 검토대기에 3행 적재된 데모 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · 스마트스토어·쿠팡 정산 자동화 세팅',
    caption: '입력 3건 → 자동 처리 흐름 → 구글시트 결과 3행 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    demoVideoUrl: 'https://www.youtube.com/shorts/Z5Z95vzyV8w',
    demoVideoLabel: '정산 자동화 25초 데모',
    demoVideoDur: '25초',
    demoVideoOrder: 2,
    meta: '로컬 시뮬레이션 · 가상 샘플 데이터 · 2026.12'
  },
  {
    no: '5',
    id: 'inquiry-ai-draft',
    status: 'live',
    kind: '문의·AI 자동화 세팅',
    title: '폼·메일 고객 문의 자동 분류·응대 시스템',
    subtitle: '폼·메일 문의를 4개 유형으로 분류하고, 한 줄 요약과 AI 답장 초안을 구글시트 ‘검토대기’에 정리',
    audience: '학원·필라테스·청소·수리 견적·1인 사업자 — 문의를 하나씩 읽고 답장 쓰느라 시간이 드는 분',
    outcome: '문의 정리 1시간 → 5분 수준 · 답장은 초안까지만, 보내는 버튼은 직접',
    features: [
      '3단계 사용법 + 그림 매뉴얼 PDF 11쪽',
      'STANDARD: 폼 또는 메일 1곳 → 구글시트 자동 적재·4개 유형 분류',
      'DELUXE 이상: AI 답장 초안 + 검토 상태값 + 오류 알림',
      'PREMIUM: 2소스 통합 + 우선순위 태그 + 주간 요약 · 자동 발송 0건'
    ],
    guide: '그림 매뉴얼 PDF 11쪽',
    tiers: [
      { label: 'STANDARD', price: '119,000원', meta: '2일 · 수정 1회' },
      { label: 'DELUXE', price: '189,000원', meta: '4일 · 수정 2회' },
      { label: 'PREMIUM', price: '249,000원', meta: '6일 · 수정 3회' }
    ],
    priceFrom: '119,000원~',
    kmongUrl: 'https://kmong.com/gig/974276',
    image: 'assets/demo-inquiry.png',
    imageWidth: 1800,
    imageHeight: 1060,
    imageAlt: '구글폼과 메일 문의 3건을 4개 유형으로 분류하고 우선순위 태그와 한 줄 요약, 답장 초안을 구글시트 검토대기에 3행 적재한 데모 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · 폼·메일 문의 자동 정리 + AI 답장 초안',
    caption: '입력 3건 → 자동 처리 흐름 → 구글시트 결과 3행 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    demoVideoUrl: 'https://www.youtube.com/shorts/XzUAn5765xg',
    demoVideoLabel: '문의·AI 답장 25초 데모',
    demoVideoDur: '25초',
    demoVideoOrder: 3,
    meta: '로컬 시뮬레이션 · 가상 샘플 데이터 · 2026.12'
  },
  {
    no: '6',
    id: 'seller-erp-alert',
    status: 'ready',
    kind: '웹앱 · 정산 적자 경고등',
    title: '초간편 셀러 정산·적자 경고등 ERP 웹앱',
    subtitle: '정산 CSV를 끌어다 놓으면 팔수록 적자인 상품·정산 누락·이번 달 실순이익을 3개의 경고등으로 보여 줍니다',
    audience: '주문 100건 이상 셀러 · 엑셀 수식보다 “올리면 결과”를 원하는 분',
    outcome: '정산 CSV 2개를 올려 3분 안에 적자 상품·정산 누락·실순이익 확인',
    features: [
      '초보자 3단계 가이드 PDF 11쪽',
      '인코딩·구분자·열 이름 자동 인식 (스마트스토어·쿠팡)',
      '적자·정산 이상·실순이익 3개 경고등 + 「얼마에 팔면 남나」 시뮬레이터',
      '서버·로그인·설치 없음 — 계산은 브라우저 안에서만'
    ],
    guide: '초보자 3단계 가이드 PDF 11쪽',
    tiers: [
      { label: 'STANDARD', price: '99,000원', meta: '2일 · 수정 1회' },
      { label: 'DELUXE', price: '199,000원', meta: '4일 · 수정 2회' },
      { label: 'PREMIUM', price: '299,000원', meta: '6일 · 수정 3회' }
    ],
    priceFrom: '99,000원~',
    inquiryTask: '정산·마진 정리',
    inquiryNote: '사전 문의: 6호 초간편 셀러 정산·적자 경고등 ERP 웹앱 (출시 준비 완료)',
    image: 'assets/demo-erp6.png',
    imageWidth: 1600,
    imageHeight: 689,
    imageAlt: '이번 달 먼저 볼 3개 — 적자 상품과 목표 마진 도달 판매가, 필요한 원가 절감, 손익분기 수량을 보여 주는 ERP 웹앱 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · 셀러 정산·적자 경고등 ERP 웹앱',
    caption: '「이번 달 먼저 볼 3개」 + 「얼마에 팔면 남나」 시뮬레이터 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    meta: '정적 웹앱 · 가상 샘플 데이터 · 2026.12'
  },
  {
    no: '7',
    id: 'hybrid-minibot',
    status: 'ready',
    kind: '카톡·웹 AI 미니봇',
    title: '카톡·웹 AI 미니봇 (버튼 FAQ + AI 답장 초안)',
    subtitle: '자주 묻는 질문은 버튼으로 1초에 답하고, 복잡한 문의만 AI 초안·구글시트 「검토대기」로 접수',
    audience: '하루 문의 10~100건 — 학원·미용실·펜션·카페·소규모 셀러',
    outcome: '자주 묻는 질문은 버튼(무료)으로 즉답 · 복잡한 문의만 AI 초안 + 시트 접수',
    features: [
      '초보자 3단계 가이드 PDF 14쪽',
      '버튼 FAQ 15개 — 오답 0·비용 0 즉답',
      '민감 문의(환불·취소·클레임)는 즉시 상담원 연결',
      'AI는 초안만 — 자동 발송 0건, 시트 「검토대기」에 저장'
    ],
    guide: '초보자 3단계 가이드 PDF 14쪽',
    tiers: [
      { label: 'STANDARD', price: '149,000원', meta: '2일 · 수정 1회' },
      { label: 'DELUXE', price: '299,000원', meta: '4일 · 수정 2회' },
      { label: 'PREMIUM', price: '599,000원', meta: '6일 · 수정 3회' }
    ],
    priceFrom: '149,000원~',
    inquiryTask: '문의·메일 정리',
    inquiryNote: '사전 문의: 7호 카톡·웹 AI 미니봇 (출시 준비 완료)',
    image: 'assets/demo-minibot7.png',
    imageWidth: 1600,
    imageHeight: 1071,
    imageAlt: '왼쪽 손님 카카오톡 채팅과 오른쪽 사장님 통합 허브 시트(카톡봇문의)로 이뤄진 하이브리드 AI 미니봇 시뮬레이터 화면 (가상 매장 샘플 데이터)',
    windowUrl: 'demo · 하이브리드 AI 미니봇 (손님 채팅 + 사장님 시트)',
    caption: '왼쪽 손님 채팅 · 오른쪽 사장님 통합 허브 시트 (가상 매장 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    meta: '0원 MVP 시뮬레이터 · 가상 샘플 데이터 · 2026.12'
  },
  {
    no: '8',
    id: 'one-page-landing',
    status: 'ready',
    kind: '원페이지 문의·예약 랜딩',
    title: '원페이지 문의·예약 랜딩 + 시트 자동 저장',
    subtitle: '모바일 최적화 원페이지 랜딩을 무료 HTTPS 주소로 열어 드리고, 문의·예약은 구글시트에 자동 저장',
    audience: '동네 학원·1인 매장·강사·컨설턴트 — 홈페이지가 없거나 월 빌더 요금이 부담스러운 분',
    outcome: '월 호스팅비 0원 · 문의·예약 폼 제출 → 구글시트 한 줄 + 이메일 알림',
    features: [
      '초보자 3단계 가이드 PDF 18쪽',
      'STANDARD: 원페이지 랜딩 + 무료 HTTPS 주소 오픈',
      'DELUXE: 문의·예약 접수 폼 → 구글시트·이메일 알림',
      'PREMIUM: 간편 견적·예약 시뮬레이터 + FAQ + 검색용 구조화 데이터'
    ],
    guide: '초보자 3단계 가이드 PDF 18쪽',
    tiers: [
      { label: 'STANDARD', price: '190,000원', meta: '3일 · 수정 2회' },
      { label: 'DELUXE', price: '390,000원', meta: '5일 · 수정 3회' },
      { label: 'PREMIUM', price: '690,000원', meta: '7일 · 수정 4회' }
    ],
    priceFrom: '190,000원~',
    inquiryTask: '웹 랜딩·전용 폼',
    inquiryNote: '사전 문의: 8호 원페이지 문의·예약 랜딩 (출시 준비 완료)',
    image: 'assets/demo-landing8.png',
    imageWidth: 1600,
    imageHeight: 1000,
    imageAlt: '가상 매장 소담당으로 만든 원페이지 랜딩 템플릿 화면 — 히어로와 메뉴·문의 버튼 (가상 샘플 데이터)',
    windowUrl: 'demo · 소담당 (가상 매장) 원페이지 랜딩',
    caption: '가상 매장 「소담당」으로 만든 예시 템플릿 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    meta: '예시 템플릿 · 가상 샘플 데이터 · 2026.12'
  },
  {
    no: '9',
    id: 'monthly-care',
    status: 'ready',
    kind: '월간 구독 · 점검·유지보수',
    title: '월간 점검·유지보수 구독 (약정 0)',
    subtitle: '만들어 둔 시트·자동화·봇·랜딩을 매달 10항목으로 미리 점검하고, 소소한 변경까지 반영하는 1개월 이용권',
    audience: '3~8호 납품 고객 · 만들어 둔 자동화를 관리할 사람이 없는 1인 사장님·셀러',
    outcome: '오류 선제 점검 + 월 1회 D-3 리포트 · 수수료율·메뉴·FAQ 소소한 변경 포함',
    features: [
      '초보자 3단계 가이드 PDF 15쪽',
      '표준 체크리스트 10항목 월간 점검 + 한 줄 결론 리포트',
      '수수료율·메뉴·영업시간·FAQ 등 소소한 변경 포함',
      '약정 없음 — 1개월(30일) 이용권 · 비밀번호 공유 없음'
    ],
    guide: '초보자 3단계 가이드 PDF 15쪽',
    tiers: [
      { label: 'LIGHT', price: '월 59,000원', meta: '단건 1개 관리 · 1개월' },
      { label: 'STANDARD', price: '월 99,000원', meta: '2~3개 묶음 · 1개월' },
      { label: 'PRO', price: '월 169,000원', meta: '10호 올인원 · 1개월' }
    ],
    priceFrom: '월 59,000원~',
    priceNote: '1개월(30일) 이용권 · 약정 없음 · 다음 달에 다시 구매하지 않으면 그대로 종료',
    inquiryTask: '기타',
    inquiryNote: '사전 문의: 9호 월간 점검·유지보수 구독 (출시 준비 완료)',
    image: 'assets/demo-care9.png',
    imageWidth: 1600,
    imageHeight: 1000,
    imageAlt: '왼쪽 점검 입력란과 오른쪽 D-3 월간 점검 리포트로 이뤄진 유지보수 리포트 템플릿 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · D-3 월간 점검 리포트 템플릿',
    caption: '월간 점검 리포트 템플릿 (가상 매장 「○○미용실」 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    meta: '운영 워크북 3종 + D-3 리포트 템플릿 · 2026.12'
  },
  {
    no: '10',
    id: 'all-in-one-hub',
    status: 'ready',
    kind: '플래그십 · 통합 허브',
    title: '올인원 플래그십 통합 허브',
    subtitle: '랜딩·문의·카톡 봇·정산 자동화·적자 경고등·월간 점검을 하나로 묶은 3~9호 통합 패키지',
    audience: '업체 3~4곳에 따로 맡기다 포기한 1인 브랜드·셀러 — 한 번에 끝내고 싶은 대표·사장님',
    outcome: '마스터 시트 4탭 통합 설계 · 단계별 검수 게이트 · 통합 테스트(리허설 15문항) · 우선 케어',
    features: [
      '초보자 3단계 가이드 PDF 14쪽',
      '4탭 통합 마스터 허브 — 주문정산·랜딩문의·카톡봇문의·월간점검',
      '단계별 검수 게이트 3개 · 통합 테스트(리허설 15문항)',
      '합산 정가 그대로 — 번들 할인 0% · 우선 케어 포함'
    ],
    guide: '초보자 3단계 가이드 PDF 14쪽',
    tiers: [
      { label: 'STARTER', price: '590,000원', meta: '14일 · 랜딩·문의·봇·점검 첫 달' },
      { label: 'BUSINESS', price: '1,090,000원', meta: '21일 · 정산·자동화·ERP·랜딩' },
      { label: 'ALL-IN-ONE FLAGSHIP', price: '2,100,000원', meta: '28일 · 3~9호 전체 + 9호 2달' }
    ],
    priceFrom: '590,000원~',
    priceNote: '합산 정가 기준 · 번들 할인 0% (개별 정가 합산을 1만 원 단위로 맞춘 정가)',
    inquiryTask: '기타',
    inquiryNote: '사전 문의: 10호 올인원 플래그십 통합 허브 (출시 준비 완료)',
    image: 'assets/demo-hub10.png',
    imageWidth: 1600,
    imageHeight: 1090,
    imageAlt: '문의·정산·점검 KPI와 상품 원가표가 담긴 통합 마스터 허브의 통합 대시보드 화면 (가상 매장 「하루공방」 샘플 데이터)',
    windowUrl: 'demo · 통합 마스터 허브 · 통합 대시보드',
    caption: '통합 대시보드 (가상 매장 「하루공방」 샘플 데이터 · FLAGSHIP 기준)',
    demoBadge: '가상 샘플 데이터',
    meta: '4탭 통합 마스터 허브 · 가상 샘플 데이터 · 2026.12'
  }
];
