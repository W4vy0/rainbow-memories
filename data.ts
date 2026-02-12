import { CharacterType, Memory, CharacterProfile } from './types';

export const profiles: CharacterProfile[] = [
  {
    id: CharacterType.HARU,
    name: "하루 (Haru)",
    role: "Retriever Girl",
    mbti: "ESFJ",
    age: 26,
    height: 165,
    appearance: "긴 곱슬 연갈색 머리, 연갈색 눈, 글래머러스한 체형",
    personality: "애정표현 과다, 헌신적, 밝음, 사소한 것에 행복",
    imageColor: "bg-orange-50",
    accentColor: "text-orange-600 border-orange-200",
    avatarUrl: "https://i.postimg.cc/jSkGHtb4/Kakao-Talk-20260212-214152036.jpg"
  },
  {
    id: CharacterType.LUNA,
    name: "루나 (Luna)",
    role: "Cat Girl",
    mbti: "ISTP",
    age: 20,
    height: 155,
    appearance: "갈색 단발, 갈색 눈, 슬렌더, 검은색 초커",
    personality: "시니컬, 독립적, 집착(츤데레), 무심한 척 신경씀",
    imageColor: "bg-slate-50",
    accentColor: "text-slate-600 border-slate-200",
    avatarUrl: "https://i.postimg.cc/BvLRNkSF/Kakao-Talk-20260212-214152036-01.jpg"
  }
];

// Provided images with distributed dates between 2020.3.1 and 2024.1.5
export const memories: Memory[] = [
  {
    id: 'm1',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/Nj04kXsp/Kakao-Talk-20260210-222958310.jpg',
    date: '2020.03.01',
    title: '',
    description: "그날의 기억.",
    tags: ['시작', '일상']
  },
  {
    id: 'm2',
    character: CharacterType.HARU,
    imageUrl: 'https://i.postimg.cc/T3P9Jb2M/Kakao-Talk-20260210-222958310-01.jpg',
    date: '2020.04.15',
    title: '',
    description: "사고뭉치...",
    tags: ['루나', '산책']
  },
  {
    id: 'm3',
    character: CharacterType.LUNA,
    imageUrl: 'https://i.postimg.cc/sg0J62xL/Kakao-Talk-20260210-222958310-02.png',
    date: '2020.06.20',
    title: '',
    description: "귀여워!",
    tags: ['너무귀여워서기절', '오후']
  },
  {
    id: 'm4',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/2S5w7Wjp/Kakao-Talk-20260210-222958310-03.jpg',
    date: '2020.08.10',
    title: '',
    description: "함께한 여름.",
    tags: ['여름', '휴가']
  },
  {
    id: 'm5',
    character: CharacterType.HARU,
    imageUrl: 'https://i.postimg.cc/P5FM3qJR/Kakao-Talk-20260210-222958310-04.png',
    date: '2020.10.05',
    title: '',
    description: "벌써 함께한지 오래되었네.",
    tags: ['가을', '식사']
  },
  {
    id: 'm6',
    character: CharacterType.LUNA,
    imageUrl: 'https://i.postimg.cc/3xbZSwNz/Kakao-Talk-20260210-222958310-05.png',
    date: '2020.12.24',
    title: '',
    description: "크리스마스!",
    tags: ['겨울', '크리스마스']
  },
  {
    id: 'm7',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/mg6SXrhG/Kakao-Talk-20260210-222958310-06.jpg',
    date: '2021.02.14',
    title: '',
    description: "발렌타인 데이날의 소동.",
    tags: ['기념일']
  },
  {
    id: 'm8',
    character: CharacterType.HARU,
    imageUrl: 'https://i.postimg.cc/pL1BGdy2/Kakao-Talk-20260210-222958310-07.jpg',
    date: '2021.04.01',
    title: '',
    description: "함께한지 벌써 1년",
    tags: ['봄', '벚꽃']
  },
  {
    id: 'm9',
    character: CharacterType.LUNA,
    imageUrl: 'https://i.postimg.cc/Qdnq4MVs/Kakao-Talk-20260210-222958310-08.jpg',
    date: '2021.06.15',
    title: '',
    description: "초여름이 시작될려나...",
    tags: ['여름']
  },
  {
    id: 'm10',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/k56vkdtn/Kakao-Talk-20260210-222958310-09.png',
    date: '2021.09.30',
    title: '',
    description: "뭐해?",
    tags: ['가을', '밤']
  },
  {
    id: 'm11',
    character: CharacterType.HARU,
    imageUrl: 'https://i.postimg.cc/YSGzJwmC/Kakao-Talk-20260210-222958310-10.png',
    date: '2021.11.11',
    title: '',
    description: "바보!",
    tags: ['빼빼로데이']
  },
  {
    id: 'm12',
    character: CharacterType.LUNA,
    imageUrl: 'https://i.postimg.cc/7LGnpyTf/Kakao-Talk-20260210-222958310-11.png',
    date: '2022.01.01',
    title: '',
    description: "새해 복 많이 받아!",
    tags: ['새해']
  },
  {
    id: 'm13',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/Gp8xZ1sB/Kakao-Talk-20260210-222958310-12.png',
    date: '2022.03.14',
    title: '',
    description: "사랑해 ㅠㅠ",
    tags: ['사탕']
  },
  {
    id: 'm14',
    character: CharacterType.HARU,
    imageUrl: 'https://i.postimg.cc/bvD9Kj20/Kakao-Talk-20260210-222958310-13.png',
    date: '2022.05.05',
    title: '',
    description: "휴일에도 귀요미들과 함께~",
    tags: ['휴일']
  },
  {
    id: 'm15',
    character: CharacterType.LUNA,
    imageUrl: 'https://i.postimg.cc/cJgBVN8D/Kakao-Talk-20260210-222958310-14.png',
    date: '2022.08.15',
    title: '',
    description: "비가 계속 내리네..",
    tags: ['장마']
  },
  {
    id: 'm16',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/Lsc3S0zV/Kakao-Talk-20260210-222958310-15.png',
    date: '2022.10.31',
    title: '',
    description: "워!",
    tags: ['할로윈']
  },
  {
    id: 'm17',
    character: CharacterType.HARU,
    imageUrl: 'https://i.postimg.cc/XvRkWDwL/Kakao-Talk-20260210-222958310-16.png',
    date: '2023.01.20',
    title: '',
    description: "산책가자고 맨날 보채..",
    tags: ['눈', '겨울']
  },
  {
    id: 'm18',
    character: CharacterType.LUNA,
    imageUrl: 'https://i.postimg.cc/HLq9mPQF/Kakao-Talk-20260210-222958310-17.png',
    date: '2023.04.05',
    title: '',
    description: "세번째 봄",
    tags: ['봄']
  },
  {
    id: 'm19',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/mrvy46YG/Kakao-Talk-20260210-222958310-18.png',
    date: '2023.07.20',
    title: '',
    description: "**나레이션** | 무더운 여름날의 피서.",
    tags: ['여름']
  },
  {
    id: 'm20',
    character: CharacterType.HARU,
    imageUrl: 'https://i.postimg.cc/pTKYLYZ7/Kakao-Talk-20260210-222958310-19.png',
    date: '2023.09.15',
    title: '',
    description: "기분 좋아보여.",
    tags: ['가을']
  },
  {
    id: 'm21',
    character: CharacterType.LUNA,
    imageUrl: 'https://i.postimg.cc/FR0gHgZw/Kakao-Talk-20260210-222958310-20.png',
    date: '2023.11.20',
    title: '',
    description: "날씨가 부쩍 추워졌네.",
    tags: ['초겨울']
  },
  {
    id: 'm22',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/cHfMLMhy/Kakao-Talk-20260210-222958310-21.png',
    date: '2024.01.01',
    title: '',
    description: "또 다른 한 해의 시작.",
    tags: ['새해', '일상']
  },
  {
    id: 'm23',
    character: 'BOTH',
    imageUrl: 'https://i.postimg.cc/LXjB8BD4/Kakao-Talk-20260210-222958310-22.png',
    date: '2024.01.05',
    title: '',
    description: "잘 자 사랑해.",
    tags: ['현재']
  }
];