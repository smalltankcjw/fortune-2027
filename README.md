# 새해담 — 2027 정미년 신년운세

Node.js 24와 npm이 설치된 환경에서 package.json이 있는 폴더를 열고 실행합니다.

```sh
npm ci
npm run dev
```

http://localhost:3000 에서 확인합니다. 테스트는 npm test, 배포용 빌드는 npm run build, 빌드 후 실행은 npm start를 사용합니다.

## Vercel 배포

압축을 풀고 package.json이 저장소 최상단에 오도록 GitHub에 올립니다. Vercel의 Add New → Project에서 저장소를 가져온 뒤 Next.js 기본 설정으로 Deploy를 선택합니다. 별도 환경 변수나 DB가 필요 없습니다.

## 수정 위치

- app/Home.js — 한국어(/)와 영어(/en) 공통 입력 폼, 언어 선택 및 결과 화면
- app/fortune.mjs — 양력 날짜 검사와 운세 문구. 생년월일을 숫자로 바꿔 정해진 문구를 선택하는 오락용 로직입니다. 실제 사주 계산은 포함하지 않습니다.
- app/style.css — 데스크톱과 모바일 스타일
- public/red-sheep.png — 붉은 양 민화

생년월일은 브라우저 메모리에서만 처리하며 서버로 전송하거나 저장하지 않습니다.
