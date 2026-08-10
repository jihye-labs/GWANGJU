import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

test("renders the required Parkment Gwangju proposal chapters in order", () => {
  const requiredIds = [
    "hero",
    "regeneration-shift",
    "location-context",
    "spatial-principle",
    "audience-journeys",
    "eat",
    "play",
    "sleep",
    "village-pass",
    "governance",
    "policy",
    "closing",
  ];

  let cursor = -1;
  for (const id of requiredIds) {
    const next = html.indexOf(`id="${id}"`);
    assert.ok(next > cursor, `${id} should appear after the previous section`);
    cursor = next;
  }
});

test("preserves the proposal content that must not be lost", () => {
  const requiredPhrases = [
    "교차로의 틈",
    "자립형 경제재생 거점",
    "광주 아시아 문화전당",
    "동명동 골목 상권",
    "다공성",
    "장소 기억 보존",
    "로컬 주민",
    "국내 관광객",
    "글로벌 관광객",
    "공유주방",
    "도심형 전통주 양조장",
    "전통주 양조장",
    "어반 평상",
    "분산형 마을 호텔",
    "Village Pass",
    "Revenue Sharing",
    "공공 리츠",
    "전남대학교",
    "스마트팜",
    "지원이 아니라, 자생을 설계합니다",
  ];

  for (const phrase of requiredPhrases) {
    assert.match(html, new RegExp(phrase), `missing phrase: ${phrase}`);
  }
});

test("keeps the richer proposal details from the approved reference board", () => {
  const requiredPhrases = [
    "기존 도시재생",
    "현재",
    "파크먼트 방식",
    "대인시장",
    "남광주시장",
    "1km 체류 자산",
    "소재 팔레트",
    "입장",
    "경험",
    "지출",
    "재방문 이유",
    "운영 선순환 구조",
    "양조는 문화입니다",
    "15:00",
    "23:00",
    "수익 다각화 모델",
    "구조 검토 이슈",
    "정책·기관 협력 생태계",
    "프로그램 예시",
  ];

  for (const phrase of requiredPhrases) {
    assert.match(html, new RegExp(phrase), `missing richer proposal phrase: ${phrase}`);
  }
});

test("uses the approved visual rules", () => {
  assert.match(html, /assets\/hero\.jpg/, "hero image should be used");
  assert.doesNotMatch(html, /ACC 문화전당/, "hero should not include the rejected ACC pin label");
  assert.match(css, /S-Core Dream/, "Korean font stack should include S-Core Dream");
  assert.match(css, /Pretendard/, "English font stack should include Pretendard");
  assert.doesNotMatch(css, /skew|clip-path|polygon|rotate\(/, "avoid diagonal visual treatments");
});

test("uses section-native assets and code-rendered diagrams instead of rough crops", () => {
  assert.doesNotMatch(html, /assets\/derived\//, "rough cropped comp fragments should not be final page assets");

  const requiredAssets = [
    "assets/generated/market-anchor.jpg",
    "assets/generated/urban-brewery-main.png",
    "assets/generated/urban-brewery-triptych.png",
    "assets/generated/village-hotel-main.png",
    "assets/generated/smartfarm-livinglab.jpg",
  ];

  for (const asset of requiredAssets) {
    assert.match(html, new RegExp(asset), `missing generated asset: ${asset}`);
  }

  const requiredSymbols = [
    "icon-market",
    "icon-kitchen",
    "icon-brewery",
    "icon-pyeongsang",
    "icon-hotel",
    "icon-pass",
    "icon-public",
    "icon-revenue",
  ];

  for (const symbol of requiredSymbols) {
    assert.match(html, new RegExp(`id="${symbol}"`), `missing pictogram symbol: ${symbol}`);
  }
});

test("applies the latest section-specific visual direction", () => {
  const requiredAssets = [
    "assets/generated/why-here-map-focus.jpg",
    "assets/generated/spatial-principle-board.png",
    "assets/generated/urban-brewery-main.png",
    "assets/generated/urban-brewery-triptych.png",
    "assets/generated/village-hotel-main.png",
    "assets/generated/village-front-desk.jpg",
    "assets/generated/village-room.jpg",
  ];

  for (const asset of requiredAssets) {
    assert.match(html, new RegExp(asset), `missing latest asset: ${asset}`);
  }

  assert.match(html, /누구를 위한 여정인가 : 타겟군의 세가지 여정/, "audience title should match requested copy");
  assert.doesNotMatch(html, /class="building-section"/, "spatial principle should use the generated architectural board image");
  assert.doesNotMatch(html, /class="journey-illustration"/, "audience journey cells should use photos instead of pictograms");
  assert.match(html, /class="journey-photo"/, "audience journey cells should include photo thumbnails");
  assert.match(html, /Village Pass : <strong>투숙객의 이동 경로가 상권의 매출 동선이 됩니다<\/strong>/, "Village Pass emphasis card should use requested copy");
  assert.doesNotMatch(html, /photo-strip/, "PLAY should not keep the repeated lower photo strip");
  assert.doesNotMatch(html, /class="rich-programs"[\s\S]*?<img/, "policy program cards should use pictograms, not photos");
});
