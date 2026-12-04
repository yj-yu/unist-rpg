/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   campus.json 은 울산과학기술원 울주캠퍼스 OSM 지도. shuttle 은 campus-gta.js 가 읽는 셔틀 정류장(첫 줄이 출발점). */
window.SCHOOL = {
 "id": "unist",
 "short": [
  "UNIST",
  "UNIST"
 ],
 "full": [
  "울산과학기술원",
  "Ulsan National Institute of Science and Technology"
 ],
 "campus": [
  "울주캠퍼스",
  "Ulju campus"
 ],
 "start": [
  190,
  45
 ],
 "yaw": -2.0,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "유니스트길 산책러",
   "UNIST-gil Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "가막못 벤치 단골",
   "Gamak Pond Bench Regular"
  ],
  [
   12,
   "학술정보관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "배터리 연구 견습생",
   "Battery Lab Apprentice"
  ],
  [
   25,
   "울주 캠퍼스 안내자",
   "Ulju Campus Guide"
  ],
  [
   30,
   "UNIST 전설",
   "UNIST Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "학술정보관 찾아가기",
    "Visit the Library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "eng",
   "t": [
    "공학관 다섯 곳 모두 둘러보기",
    "Tour all five Engineering Buildings"
   ],
   "rx": "제[1-5]공학관",
   "goal": 5,
   "xp": 150
  },
  {
   "id": "energy",
   "t": [
    "에너지, 소재 연구동 세 곳(이차전지, 탄소 소재, 첨단소재)",
    "Three energy and materials labs (batteries, carbon, advanced materials)"
   ],
   "rx": "이차전지|저차원탄소|첨단소재|복합재료|파워플랜트|해수자원",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "food",
   "t": [
    "식당동과 커뮤니티센터에서 끼니 찾기",
    "Find a meal at the Cafeteria and Community Center"
   ],
   "rx": "식당동|커뮤니티센터|과일집",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "club",
   "t": [
    "학생회관과 실내체육관 들르기",
    "Drop by the Student Union and Gymnasium"
   ],
   "rx": "학생회관|실내체육관|노천극장",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "dorm",
   "t": [
    "기숙사, 숙소 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "meals",
   "t": [
    "밥 먹는 곳 2곳 찾기",
    "Find 2 places to eat"
   ],
   "kind": "food",
   "goal": 2,
   "xp": 60
  }
 ],
 "testBuilding": "대학본부",
};
document.documentElement.style.setProperty("--c1", "#0a4ea2");
document.documentElement.style.setProperty("--c2", "#00b5e2");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#005baa",
  "accent": "#3cc8b4"
 },
 "mascot": {
  "kind": "horse",
  "body": "#f7f3ff",
  "dark": "#8fb8ff",
  "horn": "#ffd86b",
  "name": [
   "윤이",
   "Yooni"
  ],
  "about": [
   "윤이는 힘과 순수함을 뜻하는 유니콘으로, 동글동글한 유니스트의 마스코트예요.",
   "Yooni is UNIST's round little unicorn, a symbol of strength and purity."
  ],
  "source": "https://news.unist.ac.kr/kor/?p=53615",
  "emoji": "🦄"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [426, 134], "name": ["UNIST 정문", "UNIST Main Gate"], "plate": ["울산과학기술원", "UNIST"], "about": ["울주캠퍼스 입구는 따로 문을 세우지 않고 은행나무 길로 바로 이어져요.", "The Ulju campus entrance has no gate frame and leads straight into a ginkgo-lined road."], "snap": 40, "w": 8, "parts": [{"t": "box", "s": [5, 1.3, 1], "p": [-10, 0.65, 1], "c": "#d4d0c6", "r": [0, 0, 0]}, {"t": "plate", "s": [4.0, 0.546], "p": [-10, 0.7150000000000001, 1.52], "bg": "#d4d0c6", "fg": "#1b3f73", "ry": 0}, {"t": "cyl", "s": [0.18, 0.25, 2.25, 7], "p": [-15, 1.1, -2], "c": "#6b4a33"}, {"t": "ball", "s": [1.1, 1], "p": [-15, 3.0, -2], "c": "#2f5a39", "k": [1.3, 0.8, 1.3]}, {"t": "cyl", "s": [0.18, 0.25, 2.25, 7], "p": [13, 1.1, -3], "c": "#6b4a33"}, {"t": "ball", "s": [1.1, 1], "p": [13, 3.0, -3], "c": "#2f5a39", "k": [1.3, 0.8, 1.3]}]},
 {"id": "fountain1", "kind": "fountain", "at": [145.6, 39], "name": ["정문 분수대", "Main Gate Fountain"], "about": ["정문으로 들어오면 처음 만나는 분수대.", "The first fountain you meet past the main gate."], "r": 6},
 {"id": "fountain2", "kind": "fountain", "at": [-117.2, -103.3], "name": ["광장 분수대", "Plaza Fountain"], "about": ["학생들이 모이는 광장의 분수대.", "The fountain in the plaza where students gather."], "r": 5},
 {"id": "mascot", "kind": "animal", "at": [80, 0]}
];

/* 교내 셔틀(공용 school-routes.js): 정류장 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리]. 실제 셔틀은 캠퍼스 밖 노선이라 교내 순환 정류장은 게임용으로 고른 자리 */
window.SCHOOL.shuttle = { name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["gate", "정문 분수대", "Main Gate Fountain", null, [127, -38], 3.5],
    ["hq", "대학본부", "Main Administration Building", "대학본부", null, 3.5],
    ["union", "학생회관", "Student Union", "학생회관", null, 3.5],
    ["lib", "학술정보관", "Library", "학술정보관", null, 3.5],
    ["eng4", "제4공학관", "Engineering Building 4", "제4공학관", null, 3.5],
    ["eng2", "제2공학관", "Engineering Building 2", "제2공학관", null, 3.5],
    ["dorm", "기숙사", "Dormitories", null, [-250, -330], 3.5]
  ] };
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["언양식 불고기", "Eonyang-style bulgogi", "🍖", 1.15, 150], ["돼지국밥", "Pork and rice soup", "🍲", 1.14, 190]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: UNIST 뉴스센터 기사에 캠퍼스가 회백색 벽과 통유리 건물 일색이고 이차전지 연구센터만 검은 건물이라고 나옴
window.SCHOOL.facades = { mix: { stone: .55, glass: .35, ribbon: .1 }, names: [["학술정보관|이차전지산학연", "glass"], ["대학본부|경영관|공학관|자연과학관", "stone"], ["교수 아파트", "apt"], ["생활관|숙소", "dorm"]], tint: { stone: "#efeeea" } };
