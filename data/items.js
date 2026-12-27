/* =====================================================================
   디지픽 생활템 — 유튜브 쇼츠 상품 바로가기 데이터
   ---------------------------------------------------------------------
   새 회차(11호, 12호 …)를 추가할 때:
     1) downloads/ 의 커버 이미지를 images/NN.webp (540px 폭 WebP)로 저장
     2) 아래 배열 맨 앞에 객체 하나를 복사해 채워 넣기 (no 가 클수록 최신)
     3) kind: "coupang"  = 쿠팡 파트너스 단축링크 (link.coupang.com/...)
              "official" = 공식몰·공식 스토어 링크 (제휴 아님)
              "info"     = 링크 없이 가격·정보만 (url 없음)
   ※ 가격은 upload.txt 에 기록된 실제 확인가만 원 단위로 적는다. 어림수·추측 금지.
   ※ 모든 쿠팡 링크는 rel="nofollow sponsored noopener" 로 렌더링된다.
   ===================================================================== */
window.DGPICK_ITEMS = [
  {
    no: 11,
    title: "AI 회의록 녹음기 3종 비교",
    badge: "11호 최신",
    date: "2026.12.28",
    meta: "2026.12.28 확인 기준 · 쿠팡 표시가",
    summary: "239,000원 · 189,000원 · 119,200원 — 무료 전사 월 300·500·600분, 구독료까지 3종 비교",
    cover: "images/11.webp",
    keywords: ["AI녹음기", "AI회의록", "플라우드", "노트핀S", "WAVENOTE", "viaim", "노트킷", "회의록"],
    groups: [
      {
        label: "영상 3종 · 쿠팡/공식몰 (제휴 아님)",
        items: [
          {
            name: "플라우드 노트핀 S",
            price: "239,000원",
            note: "쿠팡 상품 페이지(제휴 아님) · 정가 319,000원 → 25% · 17.5g · 64GB · 최대 20시간 · 무료 전사 월 300분 · 통화 녹음 불가",
            url: "https://www.coupang.com/vp/products/8599860954?vendorItemId=91942294087",
            kind: "official"
          },
          {
            name: "WAVENOTE 카드형 (WN-01)",
            price: "189,000원",
            note: "정가 229,000원 → 17% · 2.99mm · 29g · 최대 42시간 · 통화 녹음 · 무료 전사 월 500분(첫 12개월)",
            url: "https://wavenote.ai/products/wave-note",
            kind: "official"
          },
          {
            name: "viaim 노트킷",
            price: "119,200원",
            note: "표시가 134,100원 → 11% · USB 8.5g · PC 회의 전용 · 무료 전사 월 600분 · 배터리 없음",
            url: "https://store.viaim.ai/products/viaim-notekit",
            kind: "official"
          }
        ]
      }
    ]
  },
  {
    no: 10,
    title: "AI 안경 3종 비교",
    badge: "10호",
    date: "2026.12.25",
    meta: "2026.12.25 확인 기준 · 국내 공식몰 표시가",
    summary: "650,000원~ · 1,099,000원 · 899,000원 — 화면 유무·무게·배터리·실시간 번역 설정까지 3종 비교",
    cover: "images/10.webp",
    keywords: ["AI안경", "스마트글라스", "젠틀몬스터", "인텔리전트 아이웨어", "이븐리얼리티스", "G2", "메모마인드", "번역", "테크몽"],
    groups: [
      {
        label: "영상 3종 · 공식몰 (제휴 아님)",
        items: [
          {
            name: "젠틀몬스터 인텔리전트 아이웨어",
            price: "650,000원부터",
            note: "모델별 650,000~700,000원 · 41g(39.6~43.9g) · 화면 없음 · 12MP 카메라 · 최대 9시간",
            url: "https://www.gentlemonster.com/kr/ko/intelligent-eyewear/overview",
            kind: "official"
          },
          {
            name: "이븐리얼리티스 G2",
            price: "1,099,000원",
            note: "본체+충전 케이스 · 36g · 양안 자막 640×350 · 카메라·스피커 없음 · 최대 2일",
            url: "https://www.evenrealities.com/ko-KR/store",
            kind: "official"
          },
          {
            name: "메모마인드 원",
            price: "899,000원",
            note: "정가 999,000원 · 국내 사전예약 799,000원 → 찜 쿠폰 769,000원 · 46.6g · 2,000니트 · 16시간 이상",
            url: "https://www.memo-mind.com/ko-kr/products/memomind-one-standard",
            kind: "official"
          }
        ]
      }
    ]
  },
  {
    no: 9,
    title: "AI 노트북 4종 비교",
    badge: "",
    date: "2026.12.25",
    meta: "2026.12.25 확인 기준 · 국내 공식몰 표시가(할인 전 기준가)",
    summary: "2,190,000원 ~ 8,090,000원 — 가격 차이 3.7배, 무게·배터리·AI 스펙 4종 비교",
    cover: "images/09.webp",
    keywords: ["노트북", "AI노트북", "맥북 에어", "맥북 프로", "갤럭시 북6 프로", "그램 Pro", "M5", "M5 Max"],
    groups: [
      {
        label: "영상 4종 · 공식몰 (제휴 아님)",
        items: [
          {
            name: "Apple 맥북 에어 13 M5",
            price: "2,190,000원",
            note: "M5 10코어 CPU·8코어 GPU · 16GB·512GB · 1.23kg · 최대 18시간",
            url: "https://www.apple.com/kr/shop/buy-mac/macbook-air/13-%EB%AA%A8%EB%8D%B8",
            kind: "official"
          },
          {
            name: "삼성 갤럭시 북6 프로 14 (NT940XJG-KC51G)",
            price: "2,960,000원",
            note: "기준가 · Ultra 5 338H · 16GB·512GB · 1.24kg · 최대 30시간 · Copilot+ PC",
            url: "https://www.samsung.com/sec/galaxybook/galaxy-book6-pro-nt940xjg-kc51g/",
            kind: "official"
          },
          {
            name: "LG 그램 Pro AI 2026 16 (16Z90U-KU7WK)",
            price: "5,390,000원",
            note: "기준가 · 공식몰 22% 할인 4,190,000원 · 최대혜택가 3,896,700원 · 32GB·1TB · 1.19kg",
            url: "https://www.lge.co.kr/product/notebook/16z90u-ku7wk",
            kind: "official"
          },
          {
            name: "Apple 맥북 프로 16 PROLED XDR M5 Max",
            price: "8,090,000원",
            note: "18코어 CPU·32코어 GPU · 36GB·2TB · 1.84kg · 최대 22시간",
            url: "https://www.apple.com/kr/shop/buy-mac/macbook-pro-proled-xdr",
            kind: "official"
          }
        ]
      }
    ]
  },
  {
    no: 8,
    title: "프리미엄 전기자전거 4종 비교",
    badge: "",
    date: "2026.12.24",
    meta: "2026.12.24 확인 기준 · 국내 공식 스토어 표시가",
    summary: "5,900,000원 ~ 16,500,000원 — 가격 차이 2.8배, 무게 13.13~40kg 4종 비교",
    cover: "images/08.webp",
    keywords: ["전기자전거", "자전거", "스페셜라이즈드", "SUPER73", "슈퍼73", "Turbo Vado", "S-Works", "Creo"],
    groups: [
      {
        label: "영상 4종 · 공식 스토어 (제휴 아님)",
        items: [
          {
            name: "스페셜라이즈드 Turbo Vado SL 2 4.0",
            price: "5,900,000원",
            note: "2027년형 · 18.6kg · 320W·520Wh · 최대 5시간 · 공식몰 온라인 주문 불가(매장 확인)",
            url: "https://www.specialized.com/kr/ko/turbo-vado-sl-2-40/p/4295057",
            kind: "official"
          },
          {
            name: "SUPER73 S2",
            price: "6,100,000원",
            note: "33kg · 960Wh · 250W EPAC · 8단 · 국내 정식 PAS 전용",
            url: "https://www.super73.co.kr/product/detail.html?product_no=381&cate_no=1&display_group=2",
            kind: "official"
          },
          {
            name: "SUPER73 R-ADVENTURE SE",
            price: "7,850,000원",
            note: "40kg · 960Wh · 풀서스펜션 · Magura 4피스톤 유압 디스크",
            url: "https://www.super73.co.kr/product/detail.html?product_no=561&cate_no=1&display_group=2",
            kind: "official"
          },
          {
            name: "스페셜라이즈드 S-Works Turbo Creo 2",
            price: "16,500,000원",
            note: "2027년형 · 13.13kg 카본 · 320W·50Nm · SRAM RED AXS E1 · 2026년형 15,900,000원",
            url: "https://www.specialized.com/kr/ko/s-works-turbo-creo-2-sram-red--xx1-eagle-axs/p/4263255",
            kind: "official"
          }
        ]
      },
      {
        label: "쿠팡 대안 (영상 4종 아님 · 제휴)",
        items: [
          {
            name: "아시시 브로디 e-로드 전기 로드자전거 (105급)",
            price: "5,000,000원",
            note: "2026.11.26 확인가 · 현재가는 링크에서 확인 · 영상 4종과 다른 대안",
            url: "https://link.coupang.com/a/jJv7lxip4K",
            kind: "coupang"
          },
          {
            name: "쿠팡 전기자전거 검색 결과",
            price: "",
            note: "가격은 링크에서 확인 · 영상 4종과 다른 대안 검색",
            url: "https://link.coupang.com/a/jJv9L1fKrk",
            kind: "coupang"
          }
        ]
      }
    ]
  },
  {
    no: 7,
    title: "98인치 AI TV 비교 — 삼성 vs LG",
    badge: "",
    date: "2026.12.24",
    meta: "2026.12.24 확인 기준 · 다나와 스탠드 최저가·쿠팡 판매가",
    summary: "스탠드 최저가 3,477,720원 vs 3,485,540원 — 삼성 144Hz · LG 40W, 스펙은 정반대",
    cover: "images/07.webp",
    keywords: ["98인치", "TV", "삼성 TV", "LG TV", "올레드", "Crystal UHD", "NANO", "KU98UH9000", "98NU850"],
    groups: [
      {
        label: "영상 2종 · 쿠팡 판매가 (제휴)",
        items: [
          {
            name: "삼성 Crystal UHD KU98UH9000FXKR (스탠드형)",
            price: "3,570,000원",
            note: "쿠팡 판매가·로켓배송 · 스탠드 최저가 3,477,720원(다나와) · 98인치 144Hz · HDMI 2.1 3개 · 20W",
            url: "https://link.coupang.com/a/jJvpDARB8K",
            kind: "coupang"
          },
          {
            name: "LG NANO 4K UHD AI 98NU850BENB (스탠드형)",
            price: "3,501,000원",
            note: "쿠팡 판매가·로켓배송 · 스탠드 최저가 3,485,540원(다나와) · 98인치 120Hz · 40W 2.2채널",
            url: "https://link.coupang.com/a/jJvrRBIdmm",
            kind: "coupang"
          }
        ]
      },
      {
        label: "참고 정보 (링크 없음)",
        items: [
          {
            name: "LG 올레드 evo AI OLED97G6KNA",
            price: "36,370,920원",
            note: "스탠드 최저가(다나와, 2026.12.24) · 97인치 W-OLED · 98인치 LED 2종보다 약 10.4배",
            url: "",
            kind: "info"
          }
        ]
      }
    ]
  },
  {
    no: 6,
    title: "모델Y 바닥매트 — 순정 vs 쿠팡 3종",
    badge: "",
    date: "2026.12.23",
    meta: "2026.12.23 확인 기준 · 테슬라 한국 공식몰·쿠팡 판매가",
    summary: "순정 276,000원 vs 쿠팡 170,100원·149,000원·85,900원 — 모델Y 주니퍼 5인승 바닥매트",
    cover: "images/06.webp",
    keywords: ["모델Y", "테슬라", "바닥매트", "카매트", "주니퍼", "TPE", "3W", "켈드론", "가성테크", "매트"],
    groups: [
      {
        label: "영상 4종 · 순정은 공식몰(제휴 아님), 쿠팡 3종은 제휴",
        items: [
          {
            name: "테슬라 순정 사계절 인테리어 라이너 (2048569-00)",
            price: "276,000원",
            note: "1·2열 3피스 · Model Y 2025년 4월 이후 · TPE · 트렁크·프렁크 별매",
            url: "https://shop.tesla.com/ko_kr/product/model-y-all-weather-interior-liners",
            kind: "official"
          },
          {
            name: "3W에코라이너 TPE 카매트 1열+2열",
            price: "170,100원",
            note: "정가 180,000원 → 10% 할인 · 로켓배송 · 리뷰 877개 · 주니퍼 2025년 4월~",
            url: "https://link.coupang.com/a/jImiqTHUA0",
            kind: "coupang"
          },
          {
            name: "켈드론 KELDRON 6종 세트",
            price: "149,000원",
            note: "9종 세트 179,000원 · 정가 227,150원 대비 34% 할인 · 판매자배송 · 주니퍼 2025~2027",
            url: "https://link.coupang.com/a/jImjHFXHLa",
            kind: "coupang"
          },
          {
            name: "가성테크 3D 멀티 레이어 이중 발매트",
            price: "85,900원",
            note: "정가 99,900원 → 14% 할인 · 25년 이후 모델Y 주니퍼 옵션 · 판매자배송",
            url: "https://link.coupang.com/a/jImrmL6RDo",
            kind: "coupang"
          }
        ]
      }
    ]
  },
  {
    no: 5,
    title: "AI 안경 3종 비교 — 삼성·레이밴 메타·로키드",
    badge: "5호 인기",
    date: "2026.12.22",
    meta: "2026.12.22 확인 기준 · 국내 공식가",
    summary: "650,000~700,000원 · 740,000원~ · 999,000원(케이스 포함 1,158,000원) — 화면 있는 AI 안경은 로키드뿐",
    cover: "images/05.webp",
    keywords: ["AI안경", "스마트글라스", "삼성", "젠틀몬스터", "레이밴 메타", "Wayfarer", "로키드", "Rokid", "RV101"],
    groups: [
      {
        label: "영상 3종 · 삼성은 공식몰(제휴 아님), 레이밴 메타·로키드는 쿠팡 검색 결과(제휴)",
        items: [
          {
            name: "삼성·젠틀몬스터 인텔리전트 아이웨어",
            price: "650,000~700,000원",
            note: "모델별 650,000 / 680,000 / 700,000원 · 약 41g · 화면 없음 · 쿠팡 공식 판매 없음",
            url: "https://www.gentlemonster.com/kr/ko",
            kind: "official"
          },
          {
            name: "레이밴 메타 3세대 (Wayfarer)",
            price: "740,000원부터",
            note: "일반렌즈 기준 · 편광 790,000원 · 변색 860,000원 · 51.5g · 화면 없음 · 쿠팡 검색 결과로 연결",
            url: "https://link.coupang.com/a/jFWhRkqMGO",
            kind: "coupang"
          },
          {
            name: "로키드 글래스 (RV101)",
            price: "999,000원",
            note: "단품 · 충전 케이스 별매 159,000원 → 포함 1,158,000원 · 49g · 양안 Micro-LED 640×480 · 쿠팡 검색 결과로 연결",
            url: "https://link.coupang.com/a/jFWgJyjwUS",
            kind: "coupang"
          }
        ]
      }
    ]
  },
  {
    no: 4,
    title: "세타필 모이스춰라이징 크림 550g",
    badge: "",
    date: "2026.12.21",
    meta: "2026.12.21 확인 기준 · 쿠팡 골드박스·와우할인가",
    summary: "13,450원 (정가 30,600원 → 56% 할인) · 100g당 2,445원 · 550g 대용량 보습 크림",
    cover: "images/04.webp",
    keywords: ["세타필", "보습크림", "바디크림", "대용량크림", "건조피부", "Cetaphil"],
    groups: [
      {
        label: "",
        items: [
          {
            name: "세타필 모이스춰라이징 크림 550g (1개)",
            price: "13,450원",
            note: "정가 30,600원 → 56% 할인(와우할인가·골드박스) · 100g당 2,445원 · 로켓배송 · 리뷰 9,999+",
            url: "https://link.coupang.com/a/jErzoVINA4",
            kind: "coupang"
          }
        ]
      }
    ]
  },
  {
    no: 3,
    title: "클래파 미니 무선청소기 BVC-H10",
    badge: "",
    date: "2026.12.17",
    meta: "2026.12.17 확인 기준 · 쿠팡 골드박스 판매가",
    summary: "29,520원 (정가 59,900원 → 50% 할인) · 1단 4,000Pa / 2단 8,000Pa · 본체 470g 미니 핸디 청소기",
    cover: "images/03.webp",
    keywords: ["무선청소기", "미니청소기", "핸디청소기", "차량청소기", "클래파", "KLEPA", "BVC-H10"],
    groups: [
      {
        label: "",
        items: [
          {
            name: "클래파 DC모터 미니 핸디형 무선청소기 BVC-H10",
            price: "29,520원",
            note: "정가 59,900원 → 50% 할인 · 로켓배송 · 1단 4,000Pa / 2단 8,000Pa · 본체 470g · C타입 충전",
            url: "https://link.coupang.com/a/jxNQW1s6jQ",
            kind: "coupang"
          }
        ]
      }
    ]
  },
  {
    no: 2,
    title: "부케가르니 캡슐세제 100개입",
    badge: "",
    date: "2026.12.15",
    meta: "2026.12.15 가격 기준 · 쿠팡 판매가 (작성 2026.12.17)",
    summary: "7,950원 (정가 30,000원 → 73% 할인) · 100개입 · 한 알 약 80원꼴",
    cover: "images/02.webp",
    keywords: ["캡슐세제", "세탁세제", "부케가르니", "생활용품", "딥 클린"],
    groups: [
      {
        label: "",
        items: [
          {
            name: "부케가르니 딥 클린 초고농축 캡슐세제 100개입",
            price: "7,950원",
            note: "정가 30,000원 → 73% 할인 · 100개입 · 한 알 약 80원꼴 · 로켓배송 · 리뷰 9,999+",
            url: "https://link.coupang.com/a/juuvFBeEkS",
            kind: "coupang"
          }
        ]
      }
    ]
  },
  {
    no: 1,
    title: "QCY T13 APP 무선이어폰",
    badge: "",
    date: "2026.12.15",
    meta: "2026.12.15 가격 기준 · 쿠팡 판매가 (작성 2026.12.16)",
    summary: "20,390원 (74% 할인) · 케이스 포함 최대 40시간 · 4마이크 ENC · 블루투스 5.1",
    cover: "images/01.webp",
    keywords: ["QCY", "T13", "QCY T13 APP", "무선이어폰", "블루투스이어폰", "이어폰"],
    groups: [
      {
        label: "",
        items: [
          {
            name: "QCY T13 APP 무선이어폰 (케이스 포함)",
            price: "20,390원",
            note: "74% 할인 · 이어버드 약 8시간 / 케이스 포함 최대 40시간 · 4마이크 ENC · ANC 아님",
            url: "https://link.coupang.com/a/juuqXyIU1I",
            kind: "coupang"
          }
        ]
      }
    ]
  }
];
