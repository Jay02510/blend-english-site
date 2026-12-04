# 블렌딩어학원 데모 사이트

약수역·신당동 **블렌딩어학원** 웹사이트 리뉴얼을 보여 주기 위한 정적 데모입니다. 실제 운영 사이트가 아닙니다.

한국어가 기본이고, 헤더의 **KO / EN**으로 영어 문장을 바꿉니다. 화면은 휴대폰에서 먼저 읽히도록 잡혀 있습니다.

## 실행

```bash
npm install
npm run dev
```

개발 서버는 [http://127.0.0.1:43123](http://127.0.0.1:43123) 입니다.

```bash
npm run build
npm run preview
```

`dist/`가 정적 결과물입니다. 배포 전에 도메인을 알려 주세요.

```bash
SITE_URL=https://example.com npm run build
```

`SITE_URL`은 canonical, Open Graph, 사이트맵, JSON-LD에 쓰입니다. 비워 두면 `https://blendenglish.example`이 들어갑니다.

## 페이지

- `/` 첫 화면과 상담 나이 선택
- `/programs` 5·6·7세 학습식 영어유치부, 초등부
- `/debate` 토론과 영상 자리
- `/teachers` 교사 사진 자리
- `/about` 원장 인사 자리
- `/visit` 약수역에서 오는 길과 지도
- `/consult` 상담 예약 화면
- `/faq` 질문

휴대폰 하단에는 **전화 / 카카오톡 / 상담예약**이 고정됩니다.

사진과 사실은 2026년 10월 네이버 블로그, 네이버 플레이스(1253618548), 카카오맵(1593436506)에서 가져왔습니다. 아이 얼굴이 나온 입학 포스터는 쓰지 않습니다. 머리의 문장은 현수막을 따라 그린 SVG입니다.

## 실제 정보와 자리표시자

실제 연결입니다.

- 전화 `02-2236-4100`
- 주소 서울 중구 다산로22길 14, 명진빌딩 1–3층 (신당동 333-7)
- 네이버 블로그 [blog.naver.com/blendenglish](https://blog.naver.com/blendenglish)
- 네이버 지도, 카카오맵, 구글 지도 길찾기

자리표시자입니다. 주소만 바꾸면 버튼은 그대로 동작합니다.

- 카카오톡 채널
- 네이버 예약
- 네이버 톡톡
- 원장 인사, 교사 사진, 수업 영상, 학부모 후기
- `naver-site-verification` 메타 (`NAVER_SITE_VERIFICATION_PLACEHOLDER`)

수강료는 적지 않습니다. 상담 시 안내라고만 말합니다. 사람 사진과 실명 후기는 만들지 않았습니다.

## 검색

홈 제목은 약수역 영어학원, 프로그램 제목은 신당동 영어유치원·중구, 오시는 길 제목은 중구 영어학원을 겨냥합니다. `LocalBusiness`와 `EducationalOrganization` JSON-LD, Open Graph, `sitemap-index.xml`, `robots.txt`가 포함됩니다.
