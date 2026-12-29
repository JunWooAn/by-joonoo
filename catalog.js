/* ==========================================================================
   BY joonoo — JN 정예 8종 카탈로그 (v2.2.3 · 단일 데이터 소스)
   --------------------------------------------------------------------------
   이 파일 하나만 고치면 홈(index.html) · 제품·가격(solutions.html) ·
   제품 상세(product.html?id=...) · 사용법·FAQ(guide.html)가
   모두 자동으로 다시 그려집니다.

   필드
   - id            : URL 값 ('sheet' | 'order' | 'desk' | 'radar' | 'bot' | 'showroom' | 'care' | 'suite')
   - name          : 공식 브랜드명 (JN ...)
   - tagline       : 한 줄 카피 (홈 미니 카드·상세 히어로)
   - kind          : 한 줄 분류 (예: '정산·장부')
   - category      : 필터 키 ('ledger' | 'inquiry' | 'web' | 'care' | 'suite')
   - type          : 제품 유형 (예: '엑셀 템플릿')
   - status        : 'live' 판매중 (kmongUrl 필수) — v2.2.3 기준 JN 8종 전부 판매중
   - kmongUrl      : 판매중 제품의 크몽 안전결제 URL (live 일 때만)
   - beforeAfter / beforeAfterAlt / beforeAfterCaption : 최신 Before/After 16:9 시연 이미지 (1280×720)
   - subtitle      : 1~2문장 설명
   - audience      : 이런 분께
   - outcome       : 이렇게 바뀝니다
   - warrantyDays  : 납품 후 동일 오류 무상 수정 기간(일) — 단품 6종 14 · 통합형 JN 스위트 30 · JN 케어는 null(월 구독 30일 이용권)
   - features[]    : 핵심 혜택 (3~4개)
   - guide         : 동봉 가이드 표기
   - tiers[]       : 3단 가격 { label, price, meta }
   - priceFrom     : 시작가 표기 (카드·비교표)
   - priceNote     : 가격 각주 (선택)
   - benefit       : 한정 혜택 (선택)
   - steps[]       : 3단계 사용법 { t, d }
   - image / imageWidth / imageHeight / imageAlt / windowUrl / caption / demoBadge
   - demoVideoUrl / demoVideoLabel / demoVideoDur   (공개된 작동 영상만)
   - inquiryTask   : 무료 1차 진단 Q1 선택값
   - inquiryNote   : 무료 1차 진단 Q4 메모
   ========================================================================== */

window.JN_CATEGORIES = [
  { key: 'all', label: '전체' },
  { key: 'ledger', label: '정산·장부' },
  { key: 'inquiry', label: '문의·응대' },
  { key: 'web', label: '웹·랜딩' },
  { key: 'care', label: '구독·관리' },
  { key: 'suite', label: '패키지' }
];

/* v2.2.3 — 전 페이지·상품 상세 공통 정책 문구 (단일 소스)
   priceBasis: 가격 `~` 기준 · scope: 포함/포함되지 않음 · privacyRetention: 개인정보 보관 기간
   supportNote: 지원 환경(맥 엑셀 포함) · taxNote: 크몽 공식 지출 증빙 규칙(2026-12-30 확정)
   warranty: 무상 보완 기준 — 8종 구성: 단품 6종(장부·오토주문·오토문의·마진레이더·미니봇·쇼룸) 14일 ·
             통합형 JN 스위트 30일 · 월 구독 JN 케어 30일 이용권(무상 보완과 별개)
             full: 8종 한눈에 보기 문장 · exclude: 무상 보완 제외 범위 공통 문장(FAQ·안내 동일)
             boundary: 신규 기능 추가·문구/디자인 변경은 별도 견적 또는 JN 케어 월 구독 */
window.JN_POLICY = {
  priceBasis: '시작가 = 가장 낮은 단계 기준 · 범위가 커지면 시트 수·채널 수·수정 횟수·기간이 늘어나 단계가 올라갑니다 · 최종 금액은 무료 1차 진단에서 포함 범위와 함께 안내',
  warranty: {
    singleDays: 14,
    suiteDays: 30,
    single: '납품 후 14일 동일 오류 무상 수정',
    suite: '납품 후 30일 동일 오류 무상 수정',
    singleGroup: '단품 6종(장부·오토주문·오토문의·마진레이더·미니봇·쇼룸)',
    suiteGroup: '통합형 JN 스위트',
    careGroup: '월 구독 JN 케어 30일 이용권',
    full: '단품 6종(장부·오토주문·오토문의·마진레이더·미니봇·쇼룸) 14일 · 통합형 JN 스위트 30일 · 월 구독 JN 케어 30일 이용권',
    exclude: '무상 보완 제외: 플랫폼 양식 변경 · 새 채널 추가 · 고객 파일 형식 변경 · 수정 횟수 초과(별도 견적) · 신규 기능 추가·문구/디자인 변경(별도 견적 또는 JN 케어 월 구독)',
    boundary: '무상 보완 제외: 플랫폼 양식 변경 · 새 채널 추가 · 고객 파일 형식 변경 · 수정 횟수 초과(별도 견적) · 신규 기능 추가·문구/디자인 변경(별도 견적 또는 JN 케어 월 구독)',
    careNote: 'JN 케어는 월 구독 상품(30일 이용권 · 약정 없음)으로 무상 보완 기간과 별개'
  },
  scopeInclude: [
    '견적서에 적힌 작업 범위',
    '동봉 가이드 PDF와 3단계 사용법',
    '납품 후 14일 동일 오류 무상 수정 (단품 6종 — 장부·오토주문·오토문의·마진레이더·미니봇·쇼룸 · 확정 범위 내 추가 비용 0원)',
    '납품 후 원본 시트·결과물 소유권'
  ],
  scopeIncludeSuite: [
    '견적서에 적힌 작업 범위(통합 허브 구성 전체)',
    '동봉 가이드 PDF와 3단계 사용법',
    '납품 후 30일 동일 오류 무상 수정 (통합형 JN 스위트 · 확정 범위 내 추가 비용 0원)',
    '납품 후 원본 시트·결과물 소유권'
  ],
  scopeIncludeCare: [
    '1개월(30일) 이용 기간의 월간 점검 10항목과 D-3 리포트',
    '수수료율·메뉴·영업시간·FAQ 등 소소한 변경',
    '권한 초대 방식 점검(비밀번호 공유 없음)',
    '약정 없는 1개월(30일) 이용권'
  ],
  scopeExclude: [
    '플랫폼 양식 변경 대응',
    '고객 파일 형식 변경·새 채널 추가',
    '신규 기능 추가·문구/디자인 변경(별도 견적 또는 JN 케어 월 구독)',
    '수정 횟수 초과(별도 견적)',
    '외부 도구 구독료(고객 계정 기준)'
  ],
  scopeExcludeCare: [
    '신규 기능 개발·새 채널 추가(별도 견적)',
    '플랫폼 양식 변경 대응',
    '외부 도구 구독료(고객 계정 기준)',
    '이용 기간 종료 후 점검·수정(다음 달 재구매로 연장)'
  ],
  privacyRetention: '상담 종료 후 1년(법령 의무 보존 제외)',
  supportNote: '지원 환경: 엑셀 2016 이상·구글시트 기준 · 맥(Mac) 엑셀에서도 열 수 있으며 일부 버전은 기능 차이가 있어 구글시트 사용을 권장',
  taxNote: '개인(비사업자) 판매자로 주문 금액 세금계산서 발행 불가 · 카드 결제는 신용카드 매출전표, 무통장·계좌이체는 현금영수증(의뢰인 사후 신청, 결제 후 5일 이내 · 둘 다 지출 증빙용, 매입세액공제 불가) · 크몽 구매 수수료(주문 금액의 4.5%) 세금계산서만 결제 단계에서 신청 가능(매입세액공제 가능) · 결제는 크몽 안전결제'
};

window.JN_CATALOG = [
  {
    id: 'sheet',
    name: 'JN 장부',
    tagline: '매출은 보이는데 남는 돈이 헷갈릴 때, 입력만 하면 순수익이 바로 나오는 셀러 장부',
    kind: '정산·장부',
    category: 'ledger',
    type: '엑셀 템플릿',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/960666',
    warrantyDays: 14,
    subtitle: '주문내역을 붙여 넣으면 수수료·배송비·매입원가·실마진·월별 손익까지 한 파일에서 자동 계산하는 2027 스마트스토어·쿠팡 셀러 장부',
    audience: '스마트스토어·쿠팡 1인 셀러 · 엑셀로 정산과 마진을 직접 관리하고 싶은 분',
    outcome: '주문·비용 입력 → 실마진·월별 손익·상품별 순이익 차트가 자동으로 채워집니다',
    features: [
      '3단계 사용법 + 사용가이드 PDF 6쪽 · 그림 미리보기 9장',
      '스마트스토어 Npay 등급표·쿠팡 카테고리 요율이 내장된 수수료율 마스터',
      '월별 매출·순이익, 누적 순이익, 상품별 순이익 상위 8개, 채널별 기여이익 차트',
      '매크로 없음 — 엑셀 2016 이상·구글시트·맥(Mac) 엑셀에서 동작 (맥 일부 버전은 기능 차이 가능 · 부가세관리 시트는 DELUXE 이상)'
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
    steps: [
      { t: '파일 받기', d: '결제 직후 엑셀 파일과 사용가이드 PDF 6쪽·그림 미리보기 9장을 내려받고, 시작하기 시트로 전체 흐름을 확인합니다.' },
      { t: '설정·상품마스터 입력', d: '설정 시트에서 셀러명·과세유형·스마트스토어 Npay 등급과 판매처별 수수료율을 확인하고, 상품마스터에 내 상품(매입원가·판매가·포장비·배송원가)을 적습니다.' },
      { t: '주문정산 입력 → 대시보드 확인', d: '주문정산 시트의 노란 칸에 주문일·판매처(요율)·상품코드만 적으면 수수료·정산금액·실마진이 자동 계산되고, 대시보드에서 차트로 한눈에 봅니다.' }
    ],
    image: 'assets/demo-dashboard.png',
    imageWidth: 1754,
    imageHeight: 1241,
    imageAlt: '연간 상품매출·순이익 핵심 지표와 월별 매출·누적 순이익, 비용 구조, 상품별 순이익 상위 8개, 채널별 매출과 기여이익 차트가 담긴 엑셀 장부 미리보기 (가상 샘플 데이터)',
    windowUrl: 'demo · JN 장부 · 셀러 손익·마진 대시보드',
    caption: '장부 대시보드 미리보기 — 모든 수치는 가상 샘플 데이터입니다',
    demoBadge: '가상 샘플 데이터',
    demoVideoUrl: 'https://www.youtube.com/shorts/FsaR_M-6Hfw',
    demoVideoLabel: 'JN 장부 26초 데모',
    demoVideoDur: '26초',
    beforeAfter: 'assets/ba-sheet-16x9.jpg',
    beforeAfterAlt: 'JN 장부 전후 비교 — 수작업 엑셀 정산 40~60분이 JN 장부 자동 계산 월 30분으로 바뀐 주문정산 시트 5행 (가상 예시 데이터 · 시간은 가정 기준)',
    beforeAfterCaption: '정산 마감 40~60분 → 월 30분 · 주문정산 노란 칸 입력만 하면 수수료·정산금액·순이익·마진율 자동 계산 (가상 예시 데이터 · 시간은 가정 기준)',
    inquiryTask: '손익·마진 대시보드',
    inquiryNote: '문의: JN 장부 (셀러 정산·마진 엑셀 템플릿)'
  },
  {
    id: 'order',
    name: 'JN 오토주문',
    tagline: '여기저기 흩어진 주문과 정산 내역, 매일 손으로 옮겨 적지 않아도 알아서 모아 줍니다',
    kind: '정산·장부',
    category: 'ledger',
    type: '주문·정산 자동화 세팅',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/974197',
    warrantyDays: 14,
    subtitle: '주문·정산 파일을 구글시트로 자동 적재하고, 문의 분류·답장 초안까지 한 흐름으로 정리하는 세팅',
    audience: '매주 정산 파일을 손으로 옮기는 1인·소규모 셀러와 운영 담당자',
    outcome: '정산·주문 취합과 문의 정리가 1시간 → 5분 수준 (파일 양식·문의량에 따라 달라질 수 있음)',
    features: [
      '3단계 사용법 + 그림 매뉴얼 PDF 11쪽',
      'STANDARD: 단일 채널 주문·정산 자동 적재 1개 흐름 + 신규 건 알림',
      'DELUXE 이상: 2채널 적재 + 문의 분류·답장 초안(발송 안 함) + 오류 알림',
      '자동 발송 0건 · 납품 후 14일 동일 오류 무상 수정'
    ],
    guide: '그림 매뉴얼 PDF 11쪽',
    tiers: [
      { label: 'STANDARD', price: '149,000원', meta: '3일 · 수정 1회' },
      { label: 'DELUXE', price: '249,000원', meta: '5일 · 수정 2회' },
      { label: 'PREMIUM', price: '390,000원', meta: '10일 · 수정 3회' }
    ],
    priceFrom: '149,000원~',
    priceNote: '런칭가 · 2027-01-05부터 정가 199,000 / 329,000 / 490,000원 · 외부 도구 구독료(Make·AI API 등)는 고객 계정 기준 별도 안내',
    steps: [
      { t: '사전 체크·설문 답하기', d: '사전 체크 3문항(연동할 채널·자료 받는 방법 등)과 사전 설문 5문항(채널 수, 보고 싶은 칸, 빼고 싶은 단어, 초안 말투)에 답합니다.' },
      { t: '안내 링크에서 ‘허용’ 누르기', d: '내 구글 계정과 자동화 도구(Make 또는 n8n)를 내 계정으로 연결합니다. 비밀번호는 보내지 않습니다.' },
      { t: '‘검토대기’ 확인하고 답장 초안 복사', d: '구글시트의 ‘검토대기’ 줄을 확인하고 ‘답장 초안’을 복사해 보낸 뒤 상태를 ‘검토완료’로 바꿉니다. 보내는 버튼은 직접 누릅니다 — 자동 발송은 없습니다.' }
    ],
    image: 'assets/demo-settlement.png',
    imageWidth: 1800,
    imageHeight: 1060,
    imageAlt: '스마트스토어·쿠팡 정산 관련 문의 3건이 자동 처리 흐름을 거쳐 구글시트 검토대기에 3행 적재된 데모 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · JN 오토주문 · 정산 자동화 세팅',
    caption: '입력 3건 → 자동 처리 흐름 → 구글시트 결과 3행 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    demoVideoUrl: 'https://www.youtube.com/shorts/Z5Z95vzyV8w',
    demoVideoLabel: 'JN 오토주문 25초 데모',
    demoVideoDur: '25초',
    beforeAfter: 'assets/ba-order-16x9.jpg',
    beforeAfterAlt: 'JN 오토주문 전후 비교 — 수작업 정산 파일 정리 1시간이 자동 적재 5분으로 바뀐 「정산·주문 정리」 시트 5행 (가상 예시 데이터 · 시간은 가정 기준)',
    beforeAfterCaption: '정산 파일 정리 1시간 → 5분 · 정산·주문 파일을 구글시트로 자동 적재 (가상 예시 데이터 · 시간은 가정 기준)',
    inquiryTask: '정산·마진 정리',
    inquiryNote: '문의: JN 오토주문 (주문·정산 자동화 세팅)'
  },
  {
    id: 'desk',
    name: 'JN 오토문의',
    tagline: '밀린 고객 문의, 내용 정리부터 답장 초안까지 먼저 챙겨 두는 응대 비서',
    kind: '문의·응대',
    category: 'inquiry',
    type: '문의·답장 초안 자동화 세팅',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/974276',
    warrantyDays: 14,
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
    priceNote: '런칭가 · 2027-01-05부터 정가 149,000 / 249,000 / 329,000원 · 외부 도구 구독료(Make·AI API 등)는 고객 계정 기준 별도 안내',
    steps: [
      { t: '사전 체크·설문 답하기', d: '사전 체크 3문항(문의가 들어오는 곳 등)과 사전 설문 5문항(폼·메일 주소, 자주 오는 유형, 긴급 단어, 초안 말투)에 답합니다.' },
      { t: '안내 링크에서 ‘허용’ 누르기', d: '내 구글 계정과 자동화 도구(Make 또는 n8n)를 내 계정으로 연결합니다. 비밀번호는 보내지 않습니다.' },
      { t: '‘문의·초안 검토’ 탭에서 초안 확인 → 보내기', d: '‘검토대기’ 줄의 답장 초안에서 이름·일정·가격이 맞는지 확인하고 복사해 보낸 뒤 ‘검토완료’로 바꿉니다. 자동 발송은 없습니다.' }
    ],
    image: 'assets/demo-inquiry.png',
    imageWidth: 1800,
    imageHeight: 1060,
    imageAlt: '구글폼과 메일 문의 3건을 4개 유형으로 분류하고 우선순위 태그와 한 줄 요약, 답장 초안을 구글시트 검토대기에 3행 적재한 데모 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · JN 오토문의 · 문의 자동 정리 + 답장 초안',
    caption: '입력 3건 → 자동 처리 흐름 → 구글시트 결과 3행 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    demoVideoUrl: 'https://www.youtube.com/shorts/XzUAn5765xg',
    demoVideoLabel: 'JN 오토문의 25초 데모',
    demoVideoDur: '25초',
    beforeAfter: 'assets/ba-desk-16x9.jpg',
    beforeAfterAlt: 'JN 오토문의 전후 비교 — 수작업 문의 정리 1시간이 자동 정리 5분으로 바뀐 문의 분류·답장 초안 시트, 답장 초안은 DELUXE 이상 (가상 예시 데이터 · 시간은 가정 기준)',
    beforeAfterCaption: '문의 정리 1시간 → 5분 · 답장 초안은 「검토대기」로만 저장, 자동 발송 0건 (DELUXE 이상 · 가상 예시 데이터 · 시간은 가정 기준)',
    inquiryTask: '문의·메일 정리',
    inquiryNote: '문의: JN 오토문의 (고객 문의 자동 분류·답장 초안 세팅)'
  },
  {
    id: 'radar',
    name: 'JN 마진레이더',
    tagline: '팔수록 손해 보는 상품이 생기기 전에 먼저 신호를 보내 주는 마진 신호등',
    kind: '정산·장부',
    category: 'ledger',
    type: '웹앱 · 적자 경고등',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/998326',
    warrantyDays: 14,
    subtitle: '정산 CSV를 끌어다 놓으면 팔수록 적자인 상품·정산 누락·이번 달 실순이익을 3개의 경고등으로 보여 주는 셀러 마진 웹앱',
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
    steps: [
      { t: '정산 CSV 올리기', d: '스마트스토어·쿠팡 정산 CSV를 끌어다 놓거나, 예시 데이터로 바로 체험합니다. 인코딩·구분자·열 이름은 알아서 인식합니다.' },
      { t: '3개 경고등 확인', d: '팔수록 적자인 상품·정산 누락·이번 달 실순이익을 한 화면에서 확인하고, 「얼마에 팔면 남나」 시뮬레이터를 봅니다.' },
      { t: '원가·판매가 고치고 내보내기', d: '표에서 원가·포장비·배송비를 고치면 실시간 재계산되고, 결과 CSV·PDF 리포트로 저장합니다.' }
    ],
    image: 'assets/demo-erp6.png',
    imageWidth: 1600,
    imageHeight: 689,
    imageAlt: '이번 달 먼저 볼 3개 — 적자 상품과 목표 마진 도달 판매가, 필요한 원가 절감, 손익분기 수량을 보여 주는 마진레이더 웹앱 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · JN 마진레이더 · 적자 경고등 웹앱',
    caption: '「이번 달 먼저 볼 3개」 + 「얼마에 팔면 남나」 시뮬레이터 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    beforeAfter: 'assets/ba-radar-16x9.jpg',
    beforeAfterAlt: 'JN 마진레이더 전후 비교 — 수작업 적자 상품 찾기 월 2~3시간이 자동 진단 3분으로 바뀐 적자·정산 누락 경고 화면 (가상 예시 데이터 · 시간은 가정 기준)',
    beforeAfterCaption: '적자 상품 찾기 월 2~3시간 → 3분 · 정산 CSV를 끌어다 놓으면 3개 경고등 (가상 예시 데이터 · 시간은 가정 기준)',
    inquiryTask: '정산·마진 정리',
    inquiryNote: '문의: JN 마진레이더'
  },
  {
    id: 'bot',
    name: 'JN 미니봇',
    tagline: '배송, 교환, 영업시간 질문은 카톡과 웹에서 24시간 먼저 답해 줍니다',
    kind: '문의·응대',
    category: 'inquiry',
    type: '카톡·웹 AI 미니봇',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/998441',
    warrantyDays: 14,
    subtitle: '자주 묻는 질문은 버튼으로 1초에 답하고, 복잡한 문의만 AI 초안·구글시트 ‘검토대기’로 접수',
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
    steps: [
      { t: '사전 체크·FAQ 확인', d: '사전 체크 3문항과 버튼 FAQ 15개 문구를 확인합니다. 자주 묻는 질문은 버튼으로 1초에 답합니다.' },
      { t: '카카오 채널·시트 연결', d: '안내 링크에서 내 계정으로 ‘허용’을 누르면 채팅이 구글시트 「검토대기」로 연결됩니다. 비밀번호는 보내지 않습니다.' },
      { t: '초안 확인하고 보내기', d: '복잡한 문의만 AI 답장 초안을 복사해 보내고, 환불·취소·클레임 같은 민감 문의는 즉시 상담원에게 연결됩니다.' }
    ],
    image: 'assets/demo-minibot7.png',
    imageWidth: 1600,
    imageHeight: 1071,
    imageAlt: '왼쪽 손님 카카오톡 채팅과 오른쪽 사장님 통합 허브 시트(카톡봇문의)로 이뤄진 하이브리드 AI 미니봇 시뮬레이터 화면 (가상 매장 샘플 데이터)',
    windowUrl: 'demo · JN 미니봇 (손님 채팅 + 사장님 시트)',
    caption: '왼쪽 손님 채팅 · 오른쪽 사장님 통합 허브 시트 (가상 매장 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    beforeAfter: 'assets/ba-bot-16x9.jpg',
    beforeAfterAlt: 'JN 미니봇 전후 비교 — 손으로 직접 응대하던 하루 90분이 버튼 FAQ 15개와 AI 답장 초안으로 하루 5~10분이 된 화면 (가상 예시 데이터 · 시간은 가정 기준)',
    beforeAfterCaption: '같은 질문 응대 하루 90분 → 5~10분 · 버튼 FAQ 15개 즉답 + 애매한 문의만 AI 초안 (가상 예시 데이터 · 시간은 가정 기준)',
    inquiryTask: '문의·메일 정리',
    inquiryNote: '문의: JN 미니봇'
  },
  {
    id: 'showroom',
    name: 'JN 쇼룸',
    tagline: '복잡한 홈페이지 없이 한 페이지에 소개와 문의, 예약까지 깔끔하게 담았습니다',
    kind: '웹·랜딩',
    category: 'web',
    type: '원페이지 문의·예약 랜딩',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/998579',
    warrantyDays: 14,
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
    steps: [
      { t: '내용·사진 정리해 전달', d: '소개·서비스·가격·영업시간·연락처와 사진을 전달해 주시면 원페이지 구성안을 잡습니다.' },
      { t: '시안 확인·수정', d: '모바일·PC 화면을 확인하고 정해진 수정 횟수 안에서 문구와 구성을 다듬습니다.' },
      { t: '무료 주소 오픈', d: '무료 HTTPS 주소로 열고, 문의·예약 폼 제출이 구글시트 한 줄과 이메일 알림으로 쌓이는지 함께 확인합니다.' }
    ],
    image: 'assets/demo-landing8.png',
    imageWidth: 1600,
    imageHeight: 1000,
    imageAlt: '가상 매장 소담당으로 만든 원페이지 랜딩 템플릿 화면 — 히어로와 메뉴·문의 버튼 (가상 샘플 데이터)',
    windowUrl: 'demo · JN 쇼룸 (가상 매장) 원페이지 랜딩',
    caption: '가상 매장 「소담당」으로 만든 예시 템플릿 (가상 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    beforeAfter: 'assets/ba-showroom-16x9.jpg',
    beforeAfterAlt: 'JN 쇼룸 전후 비교 — 보낼 링크 없음에서 1페이지 랜딩(무료 HTTPS 주소 · 월 유지비 0원)으로 바뀐 화면 (가상 예시 데이터 · 매장 「소담당」은 가상 예시)',
    beforeAfterCaption: '보낼 링크 없음 → 1페이지 랜딩 · 문의·예약 폼 → 구글시트 한 줄 · 무료 HTTPS 주소 · 월 유지비 0원 (가상 예시 데이터)',
    inquiryTask: '웹 랜딩·전용 폼',
    inquiryNote: '문의: JN 쇼룸 (원페이지 문의·예약 랜딩)'
  },
  {
    id: 'care',
    name: 'JN 케어',
    tagline: '만들어 둔 자동화 도구가 늘 제대로 돌아가도록 매달 대신 살펴 드립니다',
    kind: '구독·관리',
    category: 'care',
    type: '월간 점검·유지보수 구독',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/1003638',
    warrantyDays: null,
    subtitle: '만들어 둔 시트·자동화·봇·랜딩을 매달 10항목으로 미리 점검하고, 소소한 변경까지 반영하는 1개월 이용권',
    audience: 'JN 제품을 쓰는 1인 사장님·셀러 — 만들어 둔 자동화를 관리할 사람이 없는 분',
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
      { label: 'PRO', price: '월 169,000원', meta: '올인원 허브 · 1개월' }
    ],
    priceFrom: '월 59,000원~',
    priceNote: '1개월(30일) 이용권 · 약정 없음 · 다음 달에 다시 구매하지 않으면 그대로 종료',
    steps: [
      { t: '점검 대상 정리', d: '관리할 시트·자동화·봇·랜딩과 자주 바꾸는 값을 알려 주시면 점검 범위를 정합니다.' },
      { t: '월간 점검 10항목 진행', d: '접속·가동, 폼·문의, 시트 수식, 트리거 등 표준 체크리스트 10항목으로 미리 점검합니다.' },
      { t: 'D-3 리포트 확인', d: '이용 기간 종료 3일 전에 점검 결과와 다음 달 제안 1개를 받아보고, 소소한 수정은 메시지로 요청합니다.' }
    ],
    image: 'assets/demo-care9.png',
    imageWidth: 1600,
    imageHeight: 1000,
    imageAlt: '왼쪽 점검 입력란과 오른쪽 D-3 월간 점검 리포트로 이뤄진 유지보수 리포트 템플릿 화면 (가상 샘플 데이터)',
    windowUrl: 'demo · JN 케어 · D-3 월간 점검 리포트 템플릿',
    caption: '월간 점검 리포트 템플릿 (가상 매장 「○○미용실」 샘플 데이터)',
    demoBadge: '가상 샘플 데이터',
    beforeAfter: 'assets/ba-care-16x9.jpg',
    beforeAfterAlt: 'JN 케어 전후 비교 — 고장 나서 연락하는 사후 대응에서 매달 먼저 점검하는 월간 점검으로 바뀐 화면 (가상 예시 데이터)',
    beforeAfterCaption: '고장 나서 연락 → 매달 먼저 점검 · 표준 체크리스트 10항목 + D-3 리포트 · 약정·자동결제 없음 (가상 예시 데이터)',
    inquiryTask: '기타',
    inquiryNote: '문의: JN 케어 (월간 점검·유지보수 구독)'
  },
  {
    id: 'suite',
    name: 'JN 스위트',
    tagline: '주문, 문의, 정산, 예약까지 흩어진 업무 도구를 한 화면에서 묶어 씁니다',
    kind: '패키지',
    category: 'suite',
    type: '올인원 통합 허브',
    status: 'live',
    kmongUrl: 'https://kmong.com/gig/1003706',
    warrantyDays: 30,
    subtitle: '랜딩·문의·카톡 봇·정산 자동화·적자 경고등·월간 점검을 하나로 묶은 JN 통합 패키지',
    audience: '업체 3~4곳에 따로 맡기다 포기한 1인 브랜드·셀러 — 한 번에 끝내고 싶은 대표·사장님',
    outcome: '통합 마스터 허브 1부(데이터 탭 4개 + 통합 대시보드·설정·안내 = 총 6탭) · 단계별 검수 게이트 · 통합 테스트(리허설 15문항) · 우선 케어 + 납품 후 30일 무상 보완',
    features: [
      '초보자 3단계 가이드 PDF 14쪽',
      '통합 마스터 허브 1부 — 데이터 탭 4개(랜딩문의·카톡봇문의·주문정산·월간점검) + 통합 대시보드·설정·안내 = 총 6탭',
      '단계별 검수 게이트 3개 · 통합 테스트(리허설 15문항)',
      '합산 정가 그대로 — 번들 할인 0% · 우선 케어 + 납품 후 30일 동일 오류 무상 수정'
    ],
    guide: '초보자 3단계 가이드 PDF 14쪽',
    tiers: [
      { label: 'STARTER', price: '590,000원', meta: '14일 · 랜딩·문의·봇·점검 첫 달' },
      { label: 'BUSINESS', price: '1,090,000원', meta: '21일 · 정산·자동화·마진레이더·랜딩' },
      { label: 'ALL-IN-ONE FLAGSHIP', price: '2,100,000원', meta: '28일 · 8종 전체 구성 + 케어 2달' }
    ],
    priceFrom: '590,000원~',
    priceNote: '합산 정가 기준 · 번들 할인 0% (개별 정가 합산을 1만 원 단위로 맞춘 정가)',
    steps: [
      { t: '구성 확정', d: 'JN 제품 중 필요한 구성을 고르고(STARTER·BUSINESS·ALL-IN-ONE FLAGSHIP), 단계별 검수 게이트 일정을 정합니다.' },
      { t: '단계별 검수', d: '고객 확인 전에는 다음 단계를 시작하지 않습니다. 단계마다 실제로 돌아가는 화면을 보여 드리고, 확인을 받은 뒤 다음 단계로 넘어갑니다.' },
      { t: '통합 허브로 운영', d: '통합 대시보드에서 문의·정산·점검 KPI를 한눈에 확인합니다 — 데이터 탭 4개(랜딩문의·카톡봇문의·주문정산·월간점검) + 통합 대시보드·설정·안내 = 총 6탭.' }
    ],
    image: 'assets/demo-hub10.png',
    imageWidth: 1600,
    imageHeight: 1090,
    imageAlt: '문의·정산·점검 KPI와 상품 원가표가 담긴 통합 마스터 허브의 통합 대시보드 화면 (가상 매장 「하루공방」 샘플 데이터)',
    windowUrl: 'demo · JN 스위트 · 통합 마스터 허브',
    caption: '통합 대시보드 (가상 매장 「하루공방」 샘플 데이터 · FLAGSHIP 기준)',
    demoBadge: '가상 샘플 데이터',
    beforeAfter: 'assets/ba-suite-16x9.jpg',
    beforeAfterAlt: 'JN 스위트 전후 비교 — 따로따로 6곳에서 통합 마스터 허브 1개로 묶인 통합 대시보드 (가상 예시 데이터 · 가상 매장 샘플 기준)',
    beforeAfterCaption: '따로따로 6곳 → 통합 마스터 허브 1개(데이터 탭 4개 + 통합 대시보드·설정·안내 = 총 6탭) · 검수 3게이트 · 30일 무상 보완 (가상 예시 데이터 · 가상 매장 샘플 기준)',
    inquiryTask: '기타',
    inquiryNote: '문의: JN 스위트 (올인원 통합 허브)'
  }
];
