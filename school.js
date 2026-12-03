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
  }
 ],
 "testBuilding": "대학본부",
 "shuttle": [
  [
   "gate",
   "정문 분수대",
   "Main Gate Fountain",
   null,
   [
    127,
    -38
   ],
   3.5
  ],
  [
   "hq",
   "대학본부",
   "Main Administration Building",
   "대학본부",
   null,
   3.5
  ],
  [
   "union",
   "학생회관",
   "Student Union",
   "학생회관",
   null,
   3.5
  ],
  [
   "lib",
   "학술정보관",
   "Library",
   "학술정보관",
   null,
   3.5
  ],
  [
   "eng4",
   "제4공학관",
   "Engineering Building 4",
   "제4공학관",
   null,
   3.5
  ],
  [
   "eng2",
   "제2공학관",
   "Engineering Building 2",
   "제2공학관",
   null,
   3.5
  ],
  [
   "dorm",
   "기숙사",
   "Dormitories",
   null,
   [
    -250,
    -330
   ],
   3.5
  ]
 ]
};
document.documentElement.style.setProperty("--c1", "#0a4ea2");
document.documentElement.style.setProperty("--c2", "#00b5e2");
