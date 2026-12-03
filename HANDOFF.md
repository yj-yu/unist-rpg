# HANDOFF: UNIST RPG

울산과학기술원(Ulsan National Institute of Science and Technology) 울주캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(과학기술원)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/unist-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 2026-12-03 지도: 실제 울주캠퍼스. `tools/site.json` origin 129.1902E 35.5735N, bbox 129.1790~129.2015, 35.5645~35.5825, 캠퍼스 경계 OSM way 166906657. 건물 62(캠퍼스 안 50, 이름 32). 남쪽 기숙사 동들은 OSM에 이름이 없어 이름 없는 생활관으로 나온다. 이름이나 종류가 어긋난 건물은 site.json `overrides`로 바로잡는다.
- 시작: 정문 분수대 동쪽(190, 45)에서 대학본부 쪽을 본다(`school.js` start, yaw).
- 명소(`content/roles.json`): 정문 분수대, 가막못, 대운동장, 본부 앞 잔디밭(OSM 이름 "총장 잔디"), 광장 분수대, 수생비오톱. 역할 넷: 새내기, 대학원생(배터리 실험), 교직원(축제), 저녁 산책객(언양 주민).
- 학교 퀘스트(`school.js`): 학술정보관, 공학관 다섯 곳, 에너지와 소재 연구동, 식당동과 커뮤니티센터, 학생회관과 체육관, 기숙사.
- 2026-12-03 KAIST RPG의 GTA식 놀이를 통째로 옮겼다(시립대 uos-rpg 59a6cd9 이식본을 학교 공용으로 손봄): 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전, 차종(경차, 세단, SUV, 셔틀, 로드스터 등), 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바. 예전 경량판 `gta.js`는 지웠다.

## GTA 부분 구조
| 파일 | 하는 일 |
| --- | --- |
| `campus-gta.js` | KAIST 모듈이 기대하는 고리를 campus.json으로 채움: `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 관련 빈 값, `K.createShuttleRoute`(정류장은 `SCHOOL.shuttle`). 학교 이름 없음 |
| `campus-traffic.js` | 학교 자료: 차가 도는 고리(`tools/traffic_loops.py` 출력에서 고름), 고리 교차점, 택시와 주차 자리, 걷는 사람 자리(건물 이름) |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | KAIST RPG(시립대 이식본)에서 복사. 바꾼 곳은 학교 이름과 저장 키를 `window.SCHOOL`에서 읽게 한 것뿐 |
| `tests/gta.js` | 차종 넷 이상, 차 뺏기, 운전해서 움직이는지 |

셔틀 노선 순환도로(east)는 정문 분수대 앞 꼭짓점(130, -29.5)에서 시작하게 돌려 두었다. 정류장은 노선 위 거리 순으로 정렬되므로 출발 정류장 좌표는 노선 첫 구간 위에 둔다.

## 남은 일
- 이름 없는 기숙사 동(남쪽 301~309동 자리)에 이름 붙이기: OSM에 이름이 생기면 다시 받기, 아니면 build_campus.py에 osm id 손질 추가
- 함께 걷기(net.js), 학식(food.js), 길손 대화(npc.js)는 시립대에만 있다. 필요하면 같은 방식으로 옮긴다
- 사연호(남쪽 호수)는 지금 지도 범위 밖이다

엔진 파일(`world.js`, `player.js`, `rpg.js`, `ui.js`, `roles.js`, `main.js`, `i18n.js`, `ui.css`, `fleet-*.js`, `tests/`)은 KAIST 이식본(uos-rpg)과 같게 유지한다. 학교마다 다른 것은 `school.js`, `campus-traffic.js`, `content/`, `tools/site.json`, `campus.json`.
