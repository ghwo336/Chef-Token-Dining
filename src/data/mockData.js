// Mock data for Chef Token Dining platform

export const chefs = [
  {
    id: 1,
    name: "김민수",
    specialty: "프렌치 파인다이닝",
    description: "미슐랭 3스타 레스토랑 수셰프 출신. 한식 재료를 활용한 프렌치 퀴진의 새로운 해석을 선보입니다.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400",
    experience: "15년",
    tokenSymbol: "KMCT",
    totalSupply: 100000,
    soldTokens: 45000,
    tokenPrice: 10000, // KRW
    raisedAmount: 450000000,
    targetAmount: 1000000000,
    exchangeRates: [
      { tokens: 1000, meal: "런치 코스 (5코스)", description: "계절 식재료를 활용한 5코스 메뉴" },
      { tokens: 2000, meal: "디너 코스 (7코스)", description: "시그니처 메뉴를 포함한 7코스 메뉴" },
      { tokens: 5000, meal: "프리미엄 테이스팅 (10코스)", description: "와인 페어링을 포함한 10코스 메뉴" }
    ],
    milestones: [
      { stage: "주방 및 장비 준비", percentage: 30, status: "completed", description: "레스토랑 공간 확보 및 장비 구입" },
      { stage: "재료 및 인력 확보", percentage: 30, status: "in_progress", description: "숙련된 주방 인력 고용 및 재료 공급처 확보" },
      { stage: "운영비", percentage: 40, status: "pending", description: "6개월간 운영비 및 마케팅 비용" }
    ],
    trustScore: 95,
    location: "서울 강남구",
    openDate: "2025-03-01"
  },
  {
    id: 2,
    name: "박지영",
    specialty: "이탈리안 홈메이드 파스타",
    description: "이탈리아 현지에서 10년간 수련한 파스타 장인. 모든 파스타는 매일 아침 수제로 만들어집니다.",
    image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400",
    experience: "12년",
    tokenSymbol: "PJCT",
    totalSupply: 80000,
    soldTokens: 62000,
    tokenPrice: 8000,
    raisedAmount: 496000000,
    targetAmount: 640000000,
    exchangeRates: [
      { tokens: 800, meal: "파스타 세트", description: "수제 파스타 + 샐러드 + 음료" },
      { tokens: 1500, meal: "이탈리안 코스", description: "애피타이저 + 파스타 + 메인 + 디저트" },
      { tokens: 3000, meal: "셰프 테이블", description: "셰프가 직접 조리하는 특별 코스" }
    ],
    milestones: [
      { stage: "주방 및 장비 준비", percentage: 30, status: "completed", description: "파스타 제조 장비 및 공간 확보" },
      { stage: "재료 및 인력 확보", percentage: 30, status: "completed", description: "이탈리아 직수입 재료 공급처 확보" },
      { stage: "운영비", percentage: 40, status: "in_progress", description: "운영비 및 초기 재료 구입" }
    ],
    trustScore: 92,
    location: "서울 용산구",
    openDate: "2025-02-15"
  },
  {
    id: 3,
    name: "이준호",
    specialty: "모던 한식",
    description: "전통 한식의 맛을 현대적으로 재해석합니다. 발효와 숙성에 특화된 레시피를 개발하고 있습니다.",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400",
    experience: "8년",
    tokenSymbol: "LJCT",
    totalSupply: 120000,
    soldTokens: 28000,
    tokenPrice: 12000,
    raisedAmount: 336000000,
    targetAmount: 1440000000,
    exchangeRates: [
      { tokens: 1200, meal: "모던 한정식 (5첩)", description: "계절 나물과 제철 생선을 활용한 5첩 반상" },
      { tokens: 2500, meal: "프리미엄 한정식 (9첩)", description: "특선 한우와 전통 발효 음식을 포함한 9첩" },
      { tokens: 6000, meal: "궁중 요리 체험", description: "조선시대 궁중 요리를 현대적으로 재해석한 특별 코스" }
    ],
    milestones: [
      { stage: "주방 및 장비 준비", percentage: 30, status: "in_progress", description: "발효실 및 전통 조리 도구 확보" },
      { stage: "재료 및 인력 확보", percentage: 30, status: "pending", description: "유기농 식재료 공급처 확보" },
      { stage: "운영비", percentage: 40, status: "pending", description: "운영비 및 마케팅 비용" }
    ],
    trustScore: 88,
    location: "서울 종로구",
    openDate: "2025-04-01"
  },
  {
    id: 4,
    name: "최서현",
    specialty: "비건 파인다이닝",
    description: "식물성 재료만으로 만들어내는 미식의 세계. 건강과 맛, 두 마리 토끼를 모두 잡습니다.",
    image: "https://images.unsplash.com/photo-1512485800893-b08ec1ea59b1?w=400",
    experience: "6년",
    tokenSymbol: "CSCT",
    totalSupply: 60000,
    soldTokens: 48000,
    tokenPrice: 9000,
    raisedAmount: 432000000,
    targetAmount: 540000000,
    exchangeRates: [
      { tokens: 900, meal: "비건 브런치", description: "식물성 재료로 만든 건강한 브런치 세트" },
      { tokens: 1800, meal: "비건 코스 (6코스)", description: "창의적인 플레이팅의 6코스 비건 메뉴" },
      { tokens: 4000, meal: "비건 테이스팅 메뉴", description: "셰프의 시그니처 비건 요리 8코스" }
    ],
    milestones: [
      { stage: "주방 및 장비 준비", percentage: 30, status: "completed", description: "비건 전용 주방 공간 확보" },
      { stage: "재료 및 인력 확보", percentage: 30, status: "completed", description: "유기농 식재료 및 인력 확보" },
      { stage: "운영비", percentage: 40, status: "in_progress", description: "운영비 및 홍보 비용" }
    ],
    trustScore: 90,
    location: "서울 마포구",
    openDate: "2025-02-20"
  }
];

export const userPortfolio = {
  totalTokens: 8500,
  totalValue: 85000000, // KRW
  holdings: [
    {
      chefId: 1,
      chefName: "김민수",
      tokenSymbol: "KMCT",
      amount: 3000,
      purchasePrice: 10000,
      currentPrice: 10500,
      totalValue: 31500000,
      profitLoss: 1500000,
      profitLossPercent: 5
    },
    {
      chefId: 2,
      chefName: "박지영",
      tokenSymbol: "PJCT",
      amount: 4000,
      purchasePrice: 8000,
      currentPrice: 8200,
      totalValue: 32800000,
      profitLoss: 800000,
      profitLossPercent: 2.5
    },
    {
      chefId: 4,
      chefName: "최서현",
      tokenSymbol: "CSCT",
      amount: 1500,
      purchasePrice: 9000,
      currentPrice: 9200,
      totalValue: 13800000,
      profitLoss: 300000,
      profitLossPercent: 2.2
    }
  ]
};

export const redemptionHistory = [
  {
    id: 1,
    date: "2024-12-15",
    chefName: "박지영",
    mealType: "파스타 세트",
    tokensUsed: 800,
    status: "completed",
    reservationDate: "2024-12-20",
    rating: 5,
    review: "정말 환상적인 식사였습니다. 수제 파스타의 쫄깃함이 일품이었어요!"
  },
  {
    id: 2,
    date: "2024-11-28",
    chefName: "김민수",
    mealType: "런치 코스 (5코스)",
    tokensUsed: 1000,
    status: "completed",
    reservationDate: "2024-12-05",
    rating: 5,
    review: "미슐랭 레스토랑 못지 않은 퀄리티! 한식 재료를 활용한 프렌치가 신선했습니다."
  },
  {
    id: 3,
    date: "2025-01-10",
    chefName: "김민수",
    mealType: "디너 코스 (7코스)",
    tokensUsed: 2000,
    status: "reserved",
    reservationDate: "2025-01-25"
  }
];

export const platformStats = {
  totalChefs: 24,
  totalTokensSold: 1250000,
  totalRaised: 9500000000,
  activeReservations: 156
};
