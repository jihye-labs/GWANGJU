# 파크먼트 광주 — 원스크롤 랜딩 페이지

ACC(국립아시아문화전당)–동명동 도시재생 마스터플랜 「파크먼트 광주」의 원스크롤 소개 페이지입니다.
순수 HTML/CSS/JS로 제작되어 빌드 과정 없이 바로 배포할 수 있습니다.

## 폴더 구조
```
index.html        메인 페이지
css/style.css      스타일 (디자인 토큰 전부 포함)
js/main.js         스크롤 인터랙션 (진행바 · reveal 애니메이션 · 숫자 카운트업)
assets/hero.jpg     히어로 이미지
```

## 로컬 미리보기
빌드 도구가 필요 없습니다. 아래 중 하나로 로컬 서버만 띄우면 됩니다.
```bash
python3 -m http.server 8000
# 또는
npx serve .
```
그 다음 브라우저에서 http://localhost:8000 접속.

> `index.html`을 파일로 직접 열어도 대부분 보이지만, 폰트 preconnect·상대경로 이미지가 있으니 로컬 서버 사용을 권장합니다.

## GitHub Pages 배포
1. 이 폴더 내용을 그대로 저장소 루트(혹은 `docs/` 폴더)에 커밋합니다.
2. 저장소 Settings → Pages → Source에서 브랜치/폴더를 지정합니다.
3. 별도 빌드 설정이 필요 없습니다 (정적 파일 그대로 서빙).

## Vercel 배포
1. 이 폴더를 GitHub 저장소로 push합니다.
2. Vercel에서 New Project → 저장소 선택.
3. Framework Preset: **Other** (또는 "No Framework") 선택, Build Command/Output Directory는 비워둡니다.
4. Deploy.

## 커스터마이징 메모
- 색상·타이포 등 디자인 토큰은 `css/style.css` 최상단 `:root{ ... }`에 모여 있습니다.
- 챕터 사이 구분선(“틈” 모티프)은 `.seam` 블록들로, `index.html` 안에서 SVG 지그재그 path로 반복 사용됩니다.
- 통계 숫자(359만 / 2,247만 등)는 `data-count-to` 속성 값을 바꾸면 자동으로 카운트업 애니메이션에 반영됩니다.
- 본문 내용은 기획안 요약이며, REITs·재무 구조 등은 기획 단계 옵션으로 표기했습니다. 실제 수치가 확정되면 해당 문구를 갱신해 주세요.
