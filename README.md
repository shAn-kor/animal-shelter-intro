# 느린걸음 동물보호센터 소개 페이지

애니멀코퍼레이션 웹개발자 지원 과제로 만든 동물보호센터 소개 페이지입니다. '느린걸음 동물보호센터'는 과제를 위해 지어낸 센터라서 이름, 주소, 연락처, 계좌, 수치가 모두 가상입니다. 사진 속 동물도 실제 보호 동물이 아닙니다.

## 여는 방법

ZIP을 풀고 `animal-shelter-intro/index.html`을 브라우저에서 엽니다. 서버나 설치가 필요 없고, `file://`로 열어도 메뉴·필터·FAQ가 동작합니다.

## 구성

```text
animal-shelter-intro/
├── index.html   페이지 본문
├── css/style.css
├── js/main.js   모바일 메뉴, 동물 필터, FAQ 아코디언
├── images/      사진 11장(장당 300KB 이하)
└── README.md
```

페이지는 헤더, 첫 화면, 센터 소개와 운영 원칙, 보호 현황, 입양 대기 동물(개·고양이·7살 이상 필터), 입양 절차, 봉사·후원, 자주 묻는 질문, 오시는 길(직접 그린 SVG 약도), 푸터 순서입니다. 메뉴·필터·FAQ는 키보드로도 조작할 수 있습니다.

## 반응형 기준

모바일 화면을 기본으로 두고 미디어 쿼리 두 개로 배치를 바꿉니다.

- 768px 이상: 동물 카드 2열, 보호 현황·봉사·오시는 길을 2단으로
- 1100px 이상: 가로 메뉴, 첫 화면·센터 소개·입양 절차·FAQ를 2단으로, 동물 카드 3열

## 외부 라이브러리

쓰지 않았습니다. HTML, CSS, JavaScript만 썼고 CDN이나 웹폰트도 없습니다. 글꼴은 기기에 설치된 한글 글꼴을 씁니다.

## 이미지 출처

모든 사진은 Unsplash License(상업적 이용 가능, 출처 표기 의무 없음)로 배포된 무료 사진입니다. 원본을 페이지에 맞는 크기로 잘라 저장했습니다.

| 파일 | 촬영자 | Unsplash 원본 URL | 라이선스 | 크기 KB |
| --- | --- | --- | --- | ---: |
| images/hero.jpg | Sven Eisenschmidt | https://unsplash.com/photos/a-scruffy-tan-dog-stands-in-a-dry-grassy-field-D3FP0nK6hZA | Unsplash License (https://unsplash.com/license) | 264 |
| images/volunteer.jpg | Łukasz | https://unsplash.com/photos/a-person-walking-a-dog-on-a-leash-on-a-path-in-the-woods-yGE8mpbwR-o | Unsplash License (https://unsplash.com/license) | 181 |
| images/dog-bori.jpg | Katie Bernotsky | https://unsplash.com/photos/black-and-white-short-coated-dog-on-green-grass-field-during-daytime-47vG88bHW7U | Unsplash License (https://unsplash.com/license) | 47 |
| images/dog-ttangkong.jpg | Kristin Kenney | https://unsplash.com/photos/tan-dog-in-grassy-field-flQ6JwYcz0E | Unsplash License (https://unsplash.com/license) | 63 |
| images/dog-hodu.jpg | Cierra Voelkl | https://unsplash.com/photos/brown-and-white-short-coated-dog-with-blue-collar-KIDGMmVXsB8 | Unsplash License (https://unsplash.com/license) | 49 |
| images/dog-sobaek.jpg | Pauline Loroy | https://unsplash.com/photos/white-and-brown-long-coat-large-dog-U3aF7hgUSrk | Unsplash License (https://unsplash.com/license) | 37 |
| images/dog-kongi.jpg | Gerald Tan | https://unsplash.com/photos/a-young-black-and-tan-dog-rests-on-gravel-sBQkCf2knls | Unsplash License (https://unsplash.com/license) | 56 |
| images/cat-misu.jpg | Erik-Jan Leusink | https://unsplash.com/photos/selective-focus-photo-of-gray-tabby-cat-IbPxGLgJiMI | Unsplash License (https://unsplash.com/license) | 56 |
| images/cat-gyul.jpg | Martin de Arriba | https://unsplash.com/photos/orange-tabby-kitten-on-gray-concrete-floor-mpTdfoVQPuA | Unsplash License (https://unsplash.com/license) | 33 |
| images/cat-ddalgi.jpg | Tim van der Kuip | https://unsplash.com/photos/calico-cat-on-gray-textile-mdRJhxlsuGM | Unsplash License (https://unsplash.com/license) | 44 |
| images/cat-nuri.jpg | Milada Vigerova | https://unsplash.com/photos/short-fur-black-and-white-cat-on-white-mattress-ko5vGUk9ILo | Unsplash License (https://unsplash.com/license) | 29 |

## AI 도구 활용

AI 코딩 도구(Claude Code)로 마크업, 스타일, 스크립트 초안을 만들었습니다. 가상 센터로 만든다는 설정, 섹션 구성, 외부 라이브러리 없이 만든다는 원칙, 360·768·1280px 확인 기준은 제가 정했습니다. 결과는 ZIP을 새 폴더에 풀어 `file://`로 열고 세 너비에서 화면과 동작을 확인했습니다. 별도 검토를 거쳐 고칠 곳을 반영했습니다.
