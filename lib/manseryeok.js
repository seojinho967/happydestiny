"use strict";
var Manse = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key2 of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key2) && key2 !== except)
          __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod2) => __copyProps(__defProp({}, "__esModule", { value: true }), mod2);

  // ../repo/src/index.ts
  var index_exports = {};
  __export(index_exports, {
    DEFAULT_LONGITUDE: () => DEFAULT_LONGITUDE,
    EARTHLY_BRANCHES: () => EARTHLY_BRANCHES,
    EARTHLY_BRANCHES_HANJA: () => EARTHLY_BRANCHES_HANJA,
    FIVE_ELEMENTS: () => FIVE_ELEMENTS,
    HEAVENLY_STEMS: () => HEAVENLY_STEMS,
    HEAVENLY_STEMS_HANJA: () => HEAVENLY_STEMS_HANJA,
    LUNAR_MAX_YEAR: () => LUNAR_MAX_YEAR,
    LUNAR_MIN_YEAR: () => LUNAR_MIN_YEAR,
    SOLAR_TERM_NAMES: () => SOLAR_TERM_NAMES,
    SOLAR_TERM_NAMES_HANJA: () => SOLAR_TERM_NAMES_HANJA,
    TEN_GOD_HANJA: () => TEN_GOD_HANJA,
    YIN_YANG: () => YIN_YANG,
    apparentSolarLongitude: () => apparentSolarLongitude,
    calculateFourPillars: () => calculateFourPillars,
    equationOfTimeMinutes: () => equationOfTimeMinutes,
    fourPillarsToString: () => fourPillarsToString,
    getBranchTenGod: () => getBranchTenGod,
    getEarthlyBranchElement: () => getEarthlyBranchElement,
    getEarthlyBranchYinYang: () => getEarthlyBranchYinYang,
    getHeavenlyStemElement: () => getHeavenlyStemElement,
    getHeavenlyStemYinYang: () => getHeavenlyStemYinYang,
    getLuckPillars: () => getLuckPillars,
    getSolarTerm: () => getSolarTerm,
    getSolarTermsOfYear: () => getSolarTermsOfYear,
    getTenGod: () => getTenGod,
    getTenGodChart: () => getTenGodChart,
    getVoidBranches: () => getVoidBranches,
    isValidSolarDate: () => isValidSolarDate,
    lunarToSolar: () => lunarToSolar,
    solarToLunar: () => solarToLunar
  });

  // ../repo/src/constants.ts
  var HEAVENLY_STEMS = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
  var HEAVENLY_STEMS_HANJA = [
    "甲",
    "乙",
    "丙",
    "丁",
    "戊",
    "己",
    "庚",
    "辛",
    "壬",
    "癸"
  ];
  var EARTHLY_BRANCHES = [
    "자",
    "축",
    "인",
    "묘",
    "진",
    "사",
    "오",
    "미",
    "신",
    "유",
    "술",
    "해"
  ];
  var EARTHLY_BRANCHES_HANJA = [
    "子",
    "丑",
    "寅",
    "卯",
    "辰",
    "巳",
    "午",
    "未",
    "申",
    "酉",
    "戌",
    "亥"
  ];
  var YIN_YANG = ["양", "음"];
  var FIVE_ELEMENTS = ["목", "화", "토", "금", "수"];
  var STEM_ELEMENTS = [
    "목",
    "목",
    "화",
    "화",
    "토",
    "토",
    "금",
    "금",
    "수",
    "수"
  ];
  var BRANCH_ELEMENTS = [
    "수",
    // 자
    "토",
    // 축
    "목",
    // 인
    "목",
    // 묘
    "토",
    // 진
    "화",
    // 사
    "화",
    // 오
    "토",
    // 미
    "금",
    // 신
    "금",
    // 유
    "토",
    // 술
    "수"
    // 해
  ];
  var BRANCH_MAIN_STEM = {
    자: "계",
    축: "기",
    인: "갑",
    묘: "을",
    진: "무",
    사: "병",
    오: "정",
    미: "기",
    신: "경",
    유: "신",
    술: "무",
    해: "임"
  };
  var MONTH_BRANCHES = {
    1: "인",
    2: "묘",
    3: "진",
    4: "사",
    5: "오",
    6: "미",
    7: "신",
    8: "유",
    9: "술",
    10: "해",
    11: "자",
    12: "축"
  };
  var ELEMENT_GENERATES = {
    목: "화",
    화: "토",
    토: "금",
    금: "수",
    수: "목"
  };
  var ELEMENT_CONTROLS = {
    목: "토",
    토: "수",
    수: "화",
    화: "금",
    금: "목"
  };
  var TEN_GOD_HANJA = {
    비견: "比肩",
    겁재: "劫財",
    식신: "食神",
    상관: "傷官",
    편재: "偏財",
    정재: "正財",
    편관: "偏官",
    정관: "正官",
    편인: "偏印",
    정인: "正印"
  };
  var DAY_PILLAR_ANCHOR = {
    year: 1992,
    month: 10,
    day: 24,
    ganjiIndex: 9
  };

  // ../repo/src/validation.ts
  function assertIntegerInRange(value, min, max, name) {
    if (typeof value !== "number" || !Number.isInteger(value)) {
      throw new RangeError(`${name}은 정수여야 합니다: ${String(value)}`);
    }
    if (value < min || value > max) {
      throw new RangeError(`${name}은 ${min}~${max} 범위여야 합니다: ${value}`);
    }
  }
  function assertFiniteNumber(value, name) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new RangeError(`${name}은 유한한 숫자여야 합니다: ${String(value)}`);
    }
  }
  function assertBoolean(value, name) {
    if (typeof value !== "boolean") {
      throw new TypeError(`${name}은 boolean 이어야 합니다: ${String(value)}`);
    }
  }
  function assertOptionalBoolean(value, name) {
    if (value !== void 0) {
      assertBoolean(value, name);
    }
  }
  function assertHeavenlyStem(value, name = "천간") {
    if (typeof value !== "string" || !HEAVENLY_STEMS.includes(value)) {
      throw new RangeError(`${name}은 유효한 천간이어야 합니다: ${String(value)}`);
    }
  }
  function assertEarthlyBranch(value, name = "지지") {
    if (typeof value !== "string" || !EARTHLY_BRANCHES.includes(value)) {
      throw new RangeError(`${name}은 유효한 지지여야 합니다: ${String(value)}`);
    }
  }
  function assertPillar(value, name = "기둥") {
    if (value === null || typeof value !== "object") {
      throw new TypeError(`${name}은 객체여야 합니다.`);
    }
    const pillar = value;
    assertHeavenlyStem(pillar.heavenlyStem, `${name}.heavenlyStem`);
    assertEarthlyBranch(pillar.earthlyBranch, `${name}.earthlyBranch`);
  }
  function assertGender(value, name = "성별(gender)") {
    if (value !== "male" && value !== "female") {
      throw new RangeError(`${name}은 'male' 또는 'female' 이어야 합니다: ${String(value)}`);
    }
  }
  function assertDayBoundary(value, name = "일 경계(dayBoundary)") {
    if (value !== "midnight" && value !== "jasi" && value !== "splitJasi") {
      throw new RangeError(
        `${name}는 'midnight', 'jasi', 'splitJasi' 중 하나여야 합니다: ${String(value)}`
      );
    }
  }

  // ../repo/src/elements.ts
  function getHeavenlyStemYinYang(stem) {
    assertHeavenlyStem(stem);
    return HEAVENLY_STEMS.indexOf(stem) % 2 === 0 ? "양" : "음";
  }
  function getHeavenlyStemElement(stem) {
    assertHeavenlyStem(stem);
    return STEM_ELEMENTS[HEAVENLY_STEMS.indexOf(stem)];
  }
  function getEarthlyBranchYinYang(branch) {
    assertEarthlyBranch(branch);
    return EARTHLY_BRANCHES.indexOf(branch) % 2 === 0 ? "양" : "음";
  }
  function getEarthlyBranchElement(branch) {
    assertEarthlyBranch(branch);
    return BRANCH_ELEMENTS[EARTHLY_BRANCHES.indexOf(branch)];
  }

  // ../repo/src/calendar/lunar-data.ts
  var LUNAR_DATA = [
    25904,
    92828,
    23200,
    43856,
    76632,
    11104,
    41840,
    21221,
    53600,
    58544,
    87331,
    55968,
    88907,
    22224,
    10976,
    106967,
    41680,
    53584,
    117076,
    46368,
    112268,
    44448,
    21968,
    75193,
    17840,
    41648,
    107189,
    43344,
    46368,
    92833,
    43872,
    87468,
    19312,
    17776,
    86391,
    21168,
    26960,
    92500,
    23200,
    109388,
    42720,
    19168,
    107752,
    42336,
    53920,
    60070,
    54608,
    22176,
    103842,
    38352,
    84699,
    18864,
    42192,
    118999,
    45728,
    46416,
    27987,
    11680,
    38320,
    71025,
    18864,
    107641,
    25776,
    27280,
    109222,
    27472,
    11104,
    43746,
    37744,
    84331,
    51552,
    58544,
    92455,
    55968,
    23248,
    71379,
    9952,
    37600,
    103122,
    51536,
    119897,
    46240,
    46736,
    87462,
    21936,
    9680,
    42418,
    37552,
    108858,
    26960,
    29856,
    111784,
    43872,
    21424,
    11124,
    9584,
    21168,
    86705,
    26960,
    92761,
    23200,
    43856,
    83669,
    19168,
    42352,
    83171,
    53920,
    121163,
    46416,
    22176,
    103847,
    38352,
    19168,
    43444,
    42192,
    53840,
    109217,
    46416,
    87641,
    11680,
    38320,
    82805,
    18800,
    42160,
    107700,
    27280,
    109900,
    23376,
    11104,
    103656,
    37616,
    18800,
    26980,
    54432,
    125516,
    54928,
    22224,
    76634,
    9952,
    37600,
    51926,
    51536,
    54432,
    111778,
    46480,
    87756,
    21936,
    9680,
    102839,
    37552,
    43344,
    110933,
    27808,
    44368,
    76641,
    19376,
    75129,
    9584,
    21168,
    43686,
    59728,
    27296,
    105123,
    43856,
    84827,
    19168,
    42352,
    86231,
    53856,
    55632,
    87381,
    22176,
    38608,
    71122,
    19168,
    107706,
    42192,
    53840,
    119446,
    46416,
    13728,
    43938,
    38320,
    84412,
    18800,
    42160,
    45752,
    27216,
    27968,
    109396,
    11104,
    37744,
    21234,
    18800,
    25833,
    54432,
    59984,
    92822,
    22224,
    11104,
    99811,
    37600,
    51579,
    43344,
    54432,
    55976,
    46416,
    22192,
    11700,
    9680,
    37584,
    53938,
    43344,
    46297,
    27296,
    44368,
    22358,
    19376,
    9648,
    83315,
    21168,
    108875,
    59728,
    27296,
    44456,
    39760,
    19296,
    43748,
    42224,
    21088,
    119394,
    54608,
    88730,
    22176,
    38608,
    84438,
    18912,
    42192,
    54484,
    53840,
    54587,
    46400,
    46496,
    103848,
    38320,
    18864,
    43380,
    42160,
    43600,
    59985,
    27968,
    44475,
    11104,
    37744,
    19190,
    18800,
    25776,
    29859,
    55888,
    27483,
    22224,
    10976,
    37863,
    37600,
    51552,
    119125,
    54432,
    55888,
    87379,
    22176,
    42919,
    42448,
    37584,
    43702,
    43344,
    46240,
    47780,
    44368,
    21920,
    101282,
    42416,
    21367,
    21168,
    26928,
    94549,
    27296,
    44368,
    23379,
    19296,
    42472,
    42208,
    53856,
    60006,
    54560,
    55968,
    91812,
    22224,
    19168,
    43475,
    42192,
    53943,
    45648,
    54560,
    120133,
    46496,
    21968,
    21939,
    18864,
    25975,
    42160,
    43600,
    46678,
    27936,
    44448,
    23396,
    37744,
    18800,
    26995,
    25808,
    27303,
    55888,
    23200,
    44741,
    43744,
    37600,
    53987,
    51552,
    119896,
    54432,
    54608,
    88406,
    22176,
    42704,
    21972,
    21200,
    43344,
    117075,
    46240,
    111783,
    44368,
    21920,
    107429,
    42416,
    21168,
    45427,
    26928,
    27321,
    27296,
    43856,
    20310,
    19296,
    42352,
    21220,
    53600,
    59696,
    29987,
    55968,
    88743,
    22224,
    19168,
    106965,
    41680,
    53584,
    55892,
    46368,
    54953,
    44448,
    21968,
    76214,
    17840,
    41648,
    45749,
    43344,
    46368,
    109346,
    44384,
    87399,
    21360,
    17776,
    25973,
    21168,
    26960,
    31059,
    23200,
    43882,
    42704,
    19168,
    42726,
    42336,
    53920,
    60069,
    54608,
    23200,
    46755,
    42704,
    19415,
    19120,
    43216,
    54613,
    45728,
    46416,
    23892,
    19872,
    38352,
    21874,
    18864,
    43382,
    25776,
    27280,
    47780,
    27472,
    11168,
    43874,
    37744,
    21222,
    53600,
    58544,
    27941,
    55952,
    23376,
    14035,
    10976,
    41696,
    58066,
    51536,
    54614,
    46368,
    46736,
    23972,
    21968,
    9680,
    42419,
    41648,
    108727,
    43344,
    46240,
    111269,
    44368,
    21936,
    11124,
    9584,
    21241,
    21168,
    26960,
    27990,
    23200,
    43856,
    22228,
    19168,
    42352,
    83299,
    53920,
    125095,
    54608,
    23200,
    44453,
    38352,
    19168,
    43700,
    42192,
    53944,
    45712,
    46416,
    22359,
    11680,
    38352,
    19829,
    18864,
    42160,
    107699,
    27280,
    44440,
    27472,
    11104,
    103269,
    37744,
    18800,
    26980,
    58528,
    60010,
    55952,
    23248,
    76502,
    10976,
    37600,
    51925,
    51536,
    54432,
    119971,
    46736,
    22439,
    21936,
    9680,
    38325,
    37552,
    43344,
    55636,
    46240,
    46416,
    27986,
    21936,
    10102,
    9584,
    21168,
    43685,
    59728,
    27296,
    47779,
    43856,
    19416,
    19168,
    42352,
    21717,
    53856,
    55632,
    91476,
    22176,
    39632,
    21970,
    19168,
    42422,
    42192,
    53840,
    55957,
    46416,
    22176,
    44450,
    38352,
    19383,
    18864,
    42160,
    46261,
    27280,
    44352,
    47956,
    11104,
    38320,
    21362,
    18800,
    25958,
    58528,
    59984,
    92821,
    23376,
    11104,
    101091,
    37600,
    116951,
    51536,
    54432,
    120998,
    46736,
    22224,
    75188,
    9680,
    37584,
    53938,
    43344,
    54615,
    46240,
    46416,
    87381,
    19888,
    9648,
    99699,
    21168,
    43448,
    26960,
    27296,
    44710,
    43856,
    19296,
    43748,
    42352,
    21104,
    29283,
    55632,
    27479,
    22176,
    39632,
    19925,
    19168,
    42208,
    54484,
    53840,
    54680,
    46400,
    54944,
    103846,
    38320,
    18864,
    43444,
    42160,
    45690,
    27216,
    27968,
    46934,
    11104,
    38320,
    19317,
    18800,
    25776,
    29859,
    59984,
    28056,
    23248,
    11104,
    38629,
    37600,
    51552,
    59732,
    54432,
    55888,
    30034,
    22208,
    43959,
    9680,
    37584,
    51893,
    43344,
    46240,
    111779,
    46416,
    21977,
    19360,
    42416,
    21877,
    21168,
    43344,
    47444,
    27296,
    44368,
    27474,
    19296,
    42726,
    42352,
    21104,
    27237,
    55600,
    23200,
    46755,
    38608,
    19195,
    19168,
    42192,
    118998,
    53840,
    54560,
    56645,
    46752,
    38608,
    21938,
    18864,
    42359,
    42160,
    45648,
    111189,
    27968,
    44448,
    84835,
    37744,
    18936,
    18800,
    25776,
    92326,
    59984,
    27424,
    108228,
    43744,
    37600,
    53987,
    51552,
    54615,
    54432,
    55888,
    23893,
    22176,
    42704,
    21972,
    21200,
    43448,
    43344,
    46240,
    46758,
    44368,
    21920,
    43940,
    42416,
    21168,
    45683,
    26928,
    29495,
    27296,
    44368,
    84821,
    19296,
    42352,
    21732,
    53600,
    59752,
    54560,
    55968,
    92838,
    22224,
    19168,
    43476,
    41680,
    53584,
    62034,
    54560
  ];
  var LUNAR_MIN_YEAR = 1391;
  var LUNAR_MAX_YEAR = LUNAR_MIN_YEAR + LUNAR_DATA.length - 1;
  var LUNAR_BASE_UTC_MS = Date.UTC(1391, 1, 13);
  function assertYear(year) {
    assertIntegerInRange(year, LUNAR_MIN_YEAR, LUNAR_MAX_YEAR, "음력 연도(year)");
  }
  function getLeapMonth(year) {
    assertYear(year);
    return LUNAR_DATA[year - LUNAR_MIN_YEAR] & 15;
  }
  // 평생사주 2.3.1 수정: 2050년 음력 1월은 30일, 2월은 29일(합삭 2050-02-22 00:03 KST)
  LUNAR_DATA[2050 - LUNAR_MIN_YEAR] = LUNAR_DATA[2050 - LUNAR_MIN_YEAR] & ~(65536 >> 2) | 65536 >> 1;
  function getLeapMonthDays(year) {
    assertYear(year);
    const data = LUNAR_DATA[year - LUNAR_MIN_YEAR];
    if ((data & 15) === 0) return 0;
    return data & 65536 ? 30 : 29;
  }
  function getLunarMonthDays(year, month) {
    assertYear(year);
    assertIntegerInRange(month, 1, 12, "음력 월(month)");
    return LUNAR_DATA[year - LUNAR_MIN_YEAR] & 65536 >> month ? 30 : 29;
  }
  function getLunarYearDays(year) {
    assertYear(year);
    let sum = 348;
    for (let i = 32768; i > 8; i >>= 1) {
      sum += LUNAR_DATA[year - LUNAR_MIN_YEAR] & i ? 1 : 0;
    }
    return sum + getLeapMonthDays(year);
  }

  // ../repo/src/calendar/convert.ts
  var MS_PER_DAY = 864e5;
  function isValidSolarDate(year, month, day) {
    if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
      return false;
    }
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const d = new Date(Date.UTC(year, month - 1, day));
    return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
  }
  function lunarToSolar(year, month, day, isLeapMonth) {
    assertIntegerInRange(year, LUNAR_MIN_YEAR, LUNAR_MAX_YEAR, "음력 연도(year)");
    assertIntegerInRange(month, 1, 12, "음력 월(month)");
    assertBoolean(isLeapMonth, "윤달 여부(isLeapMonth)");
    const leapMonth = getLeapMonth(year);
    if (isLeapMonth && leapMonth !== month) {
      throw new RangeError(`${year}년에는 윤${month}월이 존재하지 않습니다.`);
    }
    const maxDay = isLeapMonth && leapMonth === month ? getLeapMonthDays(year) : getLunarMonthDays(year, month);
    assertIntegerInRange(day, 1, maxDay, `${year}년 ${isLeapMonth ? "윤" : ""}${month}월 일자(day)`);
    let offset = 0;
    for (let y = LUNAR_MIN_YEAR; y < year; y++) {
      offset += getLunarYearDays(y);
    }
    for (let m = 1; m < month; m++) {
      offset += getLunarMonthDays(year, m);
      if (leapMonth > 0 && m === leapMonth) {
        offset += getLeapMonthDays(year);
      }
    }
    if (isLeapMonth && leapMonth === month) {
      offset += getLunarMonthDays(year, month);
    }
    offset += day - 1;
    const solar = new Date(LUNAR_BASE_UTC_MS + offset * MS_PER_DAY);
    return {
      year: solar.getUTCFullYear(),
      month: solar.getUTCMonth() + 1,
      day: solar.getUTCDate()
    };
  }
  function solarToLunar(year, month, day) {
    if (!isValidSolarDate(year, month, day)) {
      throw new RangeError(`유효하지 않은 양력 날짜입니다: ${year}-${month}-${day}`);
    }
    const targetUTC = Date.UTC(year, month - 1, day);
    let offset = Math.floor((targetUTC - LUNAR_BASE_UTC_MS) / MS_PER_DAY);
    if (offset < 0) {
      const base = new Date(LUNAR_BASE_UTC_MS);
      const baseStr = `${base.getUTCFullYear()}-${String(base.getUTCMonth() + 1).padStart(2, "0")}-${String(base.getUTCDate()).padStart(2, "0")}`;
      throw new RangeError(
        `음력 변환 지원 범위(양력 ${baseStr}) 이전 날짜입니다: ${year}-${month}-${day}`
      );
    }
    let lunarYear = LUNAR_MIN_YEAR;
    for (; lunarYear <= LUNAR_MAX_YEAR; lunarYear++) {
      const yearDays = getLunarYearDays(lunarYear);
      if (offset < yearDays) break;
      offset -= yearDays;
    }
    if (lunarYear > LUNAR_MAX_YEAR) {
      throw new RangeError(
        `음력 변환 지원 범위(${LUNAR_MAX_YEAR}년)를 벗어났습니다: ${year}-${month}-${day}`
      );
    }
    const leapMonth = getLeapMonth(lunarYear);
    let lunarMonth = 1;
    let isLeapMonth = false;
    for (let m = 1; m <= 12; m++) {
      const monthDays = getLunarMonthDays(lunarYear, m);
      if (offset < monthDays) {
        lunarMonth = m;
        isLeapMonth = false;
        break;
      }
      offset -= monthDays;
      if (leapMonth > 0 && m === leapMonth) {
        const leapDays = getLeapMonthDays(lunarYear);
        if (offset < leapDays) {
          lunarMonth = m;
          isLeapMonth = true;
          break;
        }
        offset -= leapDays;
      }
    }
    return {
      year: lunarYear,
      month: lunarMonth,
      day: offset + 1,
      isLeapMonth
    };
  }

  // ../repo/src/astro/solar-terms-data.ts
  var SOLAR_TERM_DATA_MIN_YEAR = 1800;
  var SOLAR_TERM_DATA_MAX_YEAR = 2300;
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var OFFSET = 31;
  var PACKED = [
    "fjejeiehegeeececgdjgmhmhlgkekflgninjmhjgffdededgeggihlkomrmrlpjlfiefdfehfjhkikijighehdhchchdiejfjflgmglgjghghihkimhlfibe",
    "ZdYeafdjflgmjnlnnnnmmiieedcdffihlhlfjdicieigjgjgifieifihiihiehcgcjelhnhmgjcgZdYcYcaeefhhkimkokokoilhkfididjfkhkikiiihggh",
    "gijkkmmolokoimhmhmilhlhlhmjnkokmiigdebfchemipkpkpjoininingkghgghhkhlilhkgiehdiflhnjpjokmkljkkkkjjkjkklllnkmhlfjcgafaebgd",
    "iflhminilijhghdgchchcgbfaeafafafZfbgehhjkklikgidfcdbdbgciejfkglhkhkhhefbbZbaceghikjmhmglhmhmimhlgkeibfaeZcabaacafdkhokrm",
    "qknhkdgaeYdZecffhiijikiljkijhifheidjelgmhmjljlilimlompnomkjfgbfZfagcidjfliplsnsormmhgecebgdigkgkfjeiekfkgmgkgjgihijjljlj",
    "jiihhhkjnlqlqjnhkehcfcfdgehfkimmpqpsorlpilfjdiciejfkfkejeiehghihkhkhkgjfjfieiejdidjekhmknnmmkjhecbbbbcdgfiflgnjplrmpknij",
    "dgbebgchfgfeebfbgciflgmhmglfjeidhdgbebccbfejimjmikfgbdYcWbWdYecheihkjklmllkkjjhghehdidididhcgchdjgljolqmpmmkhifiejejekek",
    "gminjpingkdgbcacddhhlinknkmkmknjnhlgkejeifhgihighfgfhgjklnmqlpkoimgkfjejfkglhokolollkiiehbfafagcielhnjpjoinhlhihhhghefdd",
    "bcbcbdcgchdkfmiolplnkkggddadaedhiiljnjnjojnilfhbfZeZebifljmllljmjmjojnjmhkehbeZdYeZeaecggikmooqppnmjiffbdYcZfciflhlilili",
    "lhjgjegeffegejgmiojojoiniokplqlpikffcbaacbgdifkhljnlpmqkohkcgZbYbbefgiiiigggfgghfieidididiekglilhkgjgkhljmmllhjdhaeZeZfb",
    "gdjfmiokqmrnolkjghdgcfcfeifjgjgidichchdifhghghggfgfhghgghfhejflhninhkegadYcYdagdjijkkmkolqlpjngkdhbgcidkfjeidfddeehgkili",
    "likgjfjeidhbhbfbfdhhkjlkliiffccbbcbfchekgmininjninimhmglhkhiigigjfjeididjflipmsmsmqjmhjiiiikikikjkjkkljlgkdibgbgdiglknmo",
    "kmjlikikjikhkgkflflglfkfkfjdjejhmjolnnlnjmgkgkfjekgkhlhmglgkehdfdcdcccefghijlklilgkejdhdidhegdebdZdZcadbdccfdhflhninhldh",
    "beYdYfahejgjhhhgjgjfiehbeaebfdiekhmhlfjfhgiijkkjjihfedbcZbXcYdZfbiflinlqmpknhjegcdccediekfkfkfkfkflglglglgkgjijlkmjlhkgj",
    "hkjomqmqlngjcfadaddffiijjkkmnoooomnhjdhbgciejgkfjdhchdhfjijjikhkglhlhmgkfkejekgmjplplnkjifgcfcecfdhgkimjplrlqkojkhhffdfd",
    "fegehegeeedgdielgmimhlgkeidhcgbgcfdfggkinkojmfibeYcWcYeahdkflhlkmnnolnkjghefegdgdgbfZdYdafdihlkmkmikgheedccZcYcYeahekglh",
    "mgleibeYcXbacddhfkglhlhlinimhmhmgkdidfcedeeefdeeggiknoqoqmoildhcgcgeigjhkhlilikijgfebeZeagdjgnhninhmhmhmhmikhiigheiehdhe",
    "heiejgliolqmrlpkmijhgffgghiikllmlnjmgkeichbebfbgdiflimimjljhjgjglflfjdgaeYdYdZfbgdifjjlmnpnolmghcdZcZebhflgmgmhlikikiigg",
    "eecddefhiililhlgkgminjoknikdgadYbYaaZdbhekhnkqmrlpkngjcfZeZebffhijkikikhjhkjlilikgkekfkhlimjljkikjmkomomlkfgZdXcXeahdjgl",
    "hnjolplpkmihfccZdbgdiekfjeididjekflfkfighhgigighfhgigiiljokojngkdfbdZcZdbfejhmknmnolojmhkehbgbgafbhchchcfcfdeffigkhmhkfi",
    "dgcfbgchchdiejilkllkkhgdbZaZabddhgkhniniokolnjmhjehdhdgegfffbeaeagckgmjpkpingkeicgbecdddfeifkhlhlhjfidgafZfahejgkjlkkkjj",
    "jjkjklkljlikfkejeieieheidigljpmqnpnlkhjeidjekgkfkfkejekejdhdfcdeehhljnkokmikgifiejekfkgjfhghfhffefeeeffhjimjninimfjeidhd",
    "iejgmhlhjggfeebeafafagbhdiekglgkdicgbeceffhegdeabYaYbZcaeafbidjgljmkliifebcZcbeeghfieichbidididhcgbgchdifkhihfgdfchdjgmh",
    "mhkehaeYcWbWcYdceggjjllnmnllijfhcfafbhdjfkgififheigkilklllkikhlhlhmhmglgkgmjplqlpjkgecacZebhejglhninjplqkoilfgcedeefhghg",
    "gffefehgjhlininhmgkgjfififheigkimmmolnhleibeZdYdZgcjgmiokplplmljkhiehcgbfbebebfaeZeagcihkkllkkigfccbbbbdcecgdjfmjojnikfg",
    "adYbYcZedhghjhliniojojnhkeidhbfaeYdYbYZZadchglknlokmhjehaeYcXcYcaeehgihjijhifgedcacZdahdjflflgkgkglhmjnjmjjhfebeaeafagbh",
    "djfmkqmsmrknhhddccddgeififififigjeichbgbfdhfjikjkijgihihikjmimhlfjdicgbgbgbhdjfljomponplnilficgbgdjfkhmhmgkfiehfffffefef",
    "eggihjhjgjeiejekglikhieeabXaXbacddgfigmiplqlpjmfibfZdZfcjfkhihfifjfkgkfkfididhdidjfkeiegefghijlkljigecbYZWaVbYfbiflinkom",
    "plojlhieecccbfcjelfkfjejdjekglhmhlgjghhgjhkhlhkgkgmjnlpknhkbfYbXaZdeghjkllllmmlljkghcgaeZfagdheiehdhcheigjiijhkfkfjejejd",
    "ieiekfmhojnjmihgdeacYbZcafejimkojojnimgjehefcdccbdbdceddecebgcielhmilhjegaeaeaecgeghgihminimhkdgZeYcYeahelhnkmklllmknklj",
    "khifhegdgbgafaeafdhgkjnlomnlmiifedceafbhdjekglglgkglfjeidgdgggjinknjoimgkglhmjpjojnhkegeffegfgfgfhiklnnrnqlohkdhcgdhgkhk",
    "hjgiehfhfffdgdhciejflhmhlgkeicidifkijjijgiehcgbfbgdheiglhnjokpknjjiggeeeeefgiiihiegcfagbgcgcgdhdgdheieifhfeecfchekglfjcf",
    "YcWbWcYeafdgfgiilkolojlghcdZdafcidjejdgcedffghihihhhghghfieidhcgafchfkimimhkehbdZaYZbZebiekgmhojnjoinhlejdhdgfghgjhjfieh",
    "ehfkjnlpmpkpimilhkikjjiihjjlknmnmklfhbfZeagdjgminjojojojmkkjhhfheidjeididichchdjfminknlmlkkijghfhehfihljnkojpimgjfhdebdc",
    "edhgjilklljmimhlgkfjeicgaeYdYdYdZdadcegglkplpjngjcfZeZeZfahcifihjklljkhhddbbabbeciekflfkgkhlkmjmjmhkfidfccbZbXbXdZgdkhok",
    "rlqlpildgbcYaaadcgeifjfkfkgkglfjdichcheihjjjkijhihijlmonplnhjcgZeZebgdheigljomqpronmiidgaeagcjekfkejejejekfighgfhfigkhlh",
    "lhjgjgkglhojpkojkhhfecccddefhijmmonrnsmqknhkdhcgchdkglikhjhhheiekfkfkejdidiejfjekejehfiijmkmikfgbcYaYbZeciekgmjomqoqoolk",
    "ggddbddfhgjgkeididjfkglhlglgjfieifggggeheiekgmiojnhlehaeXbWbYccfhilknkmkmjlikhifhcgbhchejgkgjghfhfihkjnmnnkmhkfkfkflhmgl",
    "gmhninjnhkfgcbbYbYfcjglinjnjnjnhmgkfidfdeeeffgfgffegfgfihkhminhmhlfifhdgeheigkillmlklhkeicfZeYdZeaielhnjnjmjjihifiehdgbf",
    "ZcZdYdZeZfZfbhfjjlmnmkjhfecbbaccfdifkgmhminjmhjfgceaebfehikljmiminhnjojoinimfkdhaeZdabccedigkjolqnqmpkmfibfZfbgeiijijjii",
    "ihiijijjhigjfkgniojnjmikgkhliolqnomkjfgcgbhdjekglgmipkqlrlpjkgfededhfjgjgiegdgchchdididifihjikjkjjhighgghhliminglfichbfa",
    "fbgciekhmjnmmnknjlfjdhcgbhdjflfkeicgbfdfffhgjhighfhfhfiehdgagbhejhliliiefbbZbZcceffigkgmiokpkoingjdhdidifjgifffcfbfcifkh",
    "mjnjmimglfjdhdfdeedfgihjjljjiiffbeZeZgbjfliljmjlimimjlkljkjikglglglfkeididjgnjpmsornomklililhlhlhlhnjnkpjnhkfhcfdfghjjll",
    "mllllklkmjlhlglglgkgjfiehdhdiejgkjmnmpmqlpjohkejdjdjfmhnioknkkjijghegcfbfchfjhmjmimglgkhkikijihfecbabZabbcaebhdliolqlpkl",
    "fhadYcYcaedggfifkhlhmhleidhbgagbiekgkhjihjhkjmknknkliidfadXbWbXcafdiillonqoommjigcdZdYfbiekflgkfkflgmhlilhjhghfjgmininhm",
    "glgnjpmrmrkmggdcbbccffigjjllonqosnpjmeibeaecgeigigififighihjgkgkflfkfkfkfkfkfkflhnlonnnkmgjcfZeZeagdkgmjqlrmrnroomkjgfee",
    "deegfhgjfiehcidjglimjmikfidhdhegfggehekhokqkqjmfhaeXcXeZgdihkkkmmpmqnqloikfidhdiejdjeidgdgfhijlmnnmmllkiiehbgagbgdhekhli",
    "mimgkfgcdaaaZdbhflhnjnjnjninininhlgjghgfhfifjeiehfjhlkpmrmrkoikfifhghhiikjkjllkljkhidgZeZfcifkhnkokojmimikjiigifjeidichc",
    "hchdiekglinkomnmlmjkgiegdgeihlknkojnhmgifhdfcdcdcfeiiklmmklhkfkekflgkehbeZdYdYdaecfefhgliolqlpilfhbfaeagcjfliljkkjkikijh",
    "iffegfhgkhmiojoimililjmknlnklhiffebdafbhdkgmhnjqlrmqkpilfidfefhgkinjmhlfjfkgkhminimimimkmnnonnlljjijknmpnpkmgjcgbgcgfihk",
    "iljmkolomnmjkficgchdjflglfjeichcheifighigkhkgkgkgjfjfidjekhmimilhhfedccbbcdfgjkknlokojoinhkfidgcfcgdiehegdecbebhekfmgmhk",
    "fjdhchbhcgcfcffhjjmjnilfhcdZcZdagciekglilkmlmmmlkijhhghhghehdgafZeagdjhmkplqlojlhifeecebgchdjekflhlglfkdhbfaecffhkjmkljk",
    "hjhkimknjojnglfjfhfhfhfhfhgjjmnqrqsnpjnglejejfkglglglililikhggdfcheiglininimhmhmgmhmiljlkjjhifgdfdfdffhglinkrlrmqlnjkghe",
    "gdgeigkjkkjlhkfkfkejdichchcjekgkgkghffgfiglglgjdfZbWaWaWbXdZecgfjkmnmnlkhgdcbbacbfdidjdidieifjgjfifhehehfggfieidididiflh",
    "ojoimgjcfYbXZYZbbfdiglinkomqmojleibfaebgehhiihhgffghijlkmkmilglglglhlhkgkgkhnkpnqnnlhhbeYdYeagdkflhnjpkqlqkmiifeececgdgd",
    "gdgdfdgdiekflglhkijhiggffefegfgiilkokpkohkehaeXbXcZgdjhlknmmnmnloimfjcgbfZeagbgbgagbfcfgikknkmjkfgdebeaeafagciekhmknlmji",
    "feaaYaZbddhfkhminjpkqlpknilfjdhdgcecdcbdbfbhdjgnjokojngjdgZdYcZbcdgfhgjhihihiggdfadYdZfbigkimjlhjgjgjhjijihidhbfafagbhbg",
    "bidkgnjplpmnjhgdfcebgcifkgkfkfkfjdibfacabbcefghjjjijiihifieiejejdhdfbeaeaeaecgfihjkkmjojnhlficgZeZgcjflhmhkghfffdfcebeae",
    "afbgejgkgkeidhcfeghhihfecaZYXYYZbaebgdielinkojnhjdfZdZdaeeghgjfididjdjejejeidjdjekgkhiihigheigjhlilikgicfZcWcXdaffhhkjkk",
    "llmklkkiggcfbgciekglhkfjdidiekhljmjkkijhlhlhmhlfkekglhnioimghddbabaddhfihkjlkmjnimfkdhbfadbededfdececdbcccfdhdjejeidicgb",
    "fbfbhchdifjijjhjegbeYbWaWbYfbiflglglhkhihhgefcdbbababacacZcXcYeagejhlikgidebcZcZbbbdbfbhekgmglficfZdWbXdZfdhghigjhkhlhlh",
    "lgkgjeidhafZdYbYaZbccefijllmmmkkfgbeYcXdZfbfcgdgdhdgdheheedcdbfcielglfkdididjflhmjnijgffdebebfbfbfchfkiplqlpjmgieeddeeef",
    "gffgfffegegchbhbhchdifjfjfjeidgcgegggjhlhlficfZdXdXdYfahdjgljmmmmkmijegbdbdcfdhdhcgafZebededfddcdbcbdcddcdZbXcXdZhdjeieg",
    "acWZUXTYVZYaZZdcgekgmhmgjcfZcXbWcXdZdacaabacaecfegehfhehdgbgbgafadbcbfehgjhjghedbYYUXTZWdZgcjekfkglglgkficebbcaecgdhdhbf",
    "aeagdigmhmhmhjfhfggghfhfgeggiiljmikehadXaVZXcbfehgjhkikjkjhiegaeZdYeYeZdZdYeZeZeagehghigjgidgbeZdYdZebhdjflhmhkghedbaZWX",
    "WXYbcegjhlhlglglgjfideacZbXZWZXaYaZZaZebhelhmhmfiaeYcVbVbXdaedfghjilikgidfZbWaWaXeahdifjhjijjjijiihhgfeccZbXbWaWcXdZfdig",
    "ljokojlfgbaYWYVaXdagbhcgbgbgcgagZdYbYaZaddgfifiegdfdgfjglgkeiaeYbXZYaZbbccedghkllmjlfibeYbXbXcZebgcgbfafbdbcbabYdYeZeagc",
    "hbhbhbgbfbgchegfgfddaaXYWYXZZccfdielhminikhhddabYaYbbedffefbeZdZfafbfaeZdYdZeafbfbdaaaZdbgejeicfZbUXSWSYUaXcZecefgiikjjh",
    "gddaaZaZbZfbgbfaeZdZdbecgdgehehffedecfbgafZfZfbhdjejdibfYbWYWXYZdchekfkfjeifieidgaeZeaebeefgffddbbacceeigjhlgkeidieieiei",
    "eheheifighfdcZbVZVaWdZgchdjeieichbfacaZaYbYbYbYbXbXbYbXcXdZfafcgdfddccbaZaZaabccedgcgbgaeZcXZUYTYTZXcagdhfgfdebfafafZeYc",
    "WbVZUZTZUZUYUXWYbbgfjgjefbcYaWZVZVbWdYeaebfdfefdeabYZYaaacbechcichbhchdiejfjeidgacYYYVYVaVbWdZfbjelhmhlfibeXaWYXabbecebd",
    "acadbecgcfafaeZfcgehfhdfcebecffijikgidgZdXbWbXcXdZfbhflhmjmjjhefacXbYcZeaeafZdYdYeYeadbddcdddcdcdcdbcbdadafcidkfjehdeZaW",
    "YVYVZYcbeefhgkhmhmfibfZbVaVaXdZeZcYaXZYYbZebfbfadZcYcXcYcWbVZUZXbbefggecaZWVTTSTSWUZVbXdZgdieifidfbcYaXZXZZZbYbWbVbVbXdZ",
    "gbididhcgbdZaZZZYaYbZcZecgdgdgaeXaUXSXTYXbceffffefegfffefceZeYdYeZeaeZdYdXcYechfjikihhdgbfafZeafafbhciejeidgacYYXWYWZYcb",
    "fdheiehehchbfaeZcZcZaYZXYWYWYXZaacbfdiekejcgaeXbVZVaXcZfcgeggegcgbeXbVZSYTZUcYebhchcgcedefdfcebbYYVWUVTWTXTZVaXdbgfjilhj",
    "eeZaWXTVVVYXbYeagbhchchbfZdXbVbVbXbadddgdgchdidiejgkfjcfXbUXSWSVVXZZcbeehhiijhiefZaTXRXSYWbadadZcZbZdadbdcbbZbXcYeZfbgbf",
    "aeZfafciejfgdbZWXTWTYUaWbYdbgdjflgkeibdYZWXXXYYaabaaaaZaYbXbXcXcYcYcZcZcZdZdYdZcaccdfdhdhcfYbVYSXSXUbXeahdifihiigiegbdYa",
    "VZWaYcaeZdYcXbWaYcbdcdccbbaaZZZaaZaXaVbXdagchdgadXZTXRWTXWZZbdbfchdididicgaeYcXcYcYdacaaaYZXaXbZdcgehfjehcfZeYdYbZcacbdb",
    "dbdcdbcbZYWYTZUbYechdjdhbfafafafcecdcbdbfbgbfafYdXcXdZgciekfjegdedcdcdcdcecececeaeYdWbUYUXUYXaZdcfegdfcecbbYbXcWcWcXbWaU",
    "ZUZUaUZVbXbacccfcfbeZcWZUYUZVbYeZgafadZcaaZYXVWUVUWWZZcbeceZdXcXbXcZcabXZUXSURTRTTUVTXUaWeahdjeicfXbUYSWSXUZYaaacZdaeaea",
    "eZcYbXbXbXdYeaebecdcccddefgghgeeabVXSWRXTZWbYdagchfkgkfhddaYYUYUaXeZeZdYdXcXdYeafbfcebccbecfcgbeadadagdiflfkdgZbXYWWWXXY",
    "ZabddfghihjficgYcWaWZWaWbXbXbWaWZXZZacafbfbfaeYdXcWbWbWbWcYebfegfffbcXYTURUTWVaYdZgbhcieififfccZZWYXZYZZYYVXTWSYVcYfbgcg",
    "aeYcVaUYUXTVTTVUZYdagbgbeXaTXRWQWRYUZWaZaccedfefefcdacZcYbWaUaUYTWUXVYWbafdhfighfdcZaVYTZUaVbXcYdZeZfaeZcXZVWVUYWbYebfbf",
    "aeZeafbgbhbgbeZbZaZZaZZXYYZYbcfejglhleicfZcYcYbYcaebecfdedccZbWaUZUZUaXdZfagbgafaeadbcbbcacYbVZUXSXUYVaWcXebhdhfiggfcbZX",
    "WVVWXYZdbfbfafZeZdYcXaVXTXUYWbZebedccZdZeZfagbfYcUYRVPTPVQVTXWYabeeigjghdeZaUWSVSXTaWdZdbecdcdccccbbaaZZZYbYdZeZfbeafaea",
    "gchcgbfZaVVSRSQUSYVcYfagchdidjchadWYSVTUWXaZdacZaXaXZYcYdZdXdXcWbYbacbdbcZbZcceffgefacWYSWQVRXTZXcZfbhdieiefcaaWYTXSXTYU",
    "ZWaWaVZUaVaVbXaabbabYaYZXYXZXZYbYcYfahcgbfabXXUURTRVTYYccdfdgdidichbfYcVZTYTYUZVaVZWXWVYXbYebgbfZdXaWZUYTZTYUYVZZbcdfeec",
    "bYYVUTUSVTYVcYeZfagbgdfdfcebdacabZZZXaVaUaVZUaWcYfbiejejcfabXXXWYWaYbYcYcYcYcYcXbWZUZUYWaacdfffddbbbbabcbeaeZdYdXcXbXbXa",
    "WaVaWcZfeggggdgaeXbWcXcXdZfafafYdXcWYVWWVWUYVaXbZdaeadZcWbVaVaWbXaYZXXVVTUTUUWWXYYaYeafbgcgadYaUXTXTYVbYcZbZZZWZVZVaVZUY",
    "SYTYUaXcYdXbWYVWXXZYcacZZVXSTRSPTPVRXSYVaYdceegeebbYYVVVVVVYWbXdXcWaWaXcXcYdZeZdadadcbdaeZdYcXcXeagcidhbeXaTWSUTVXXaacad",
    "bedfegfgceZbVZUZWbZcacaaXZWYWaZcdefdgcgbfZfafaeZdXcXcZgcheheecaaVYTXSXUZWbYdagbgcichbeabYYYYYXYWXWWVWUWUWUYUaXdafbfbdYaX",
    "YUXUWUYVYXZaaebgbgadXbTWQVQWRYVbXdadbcdcecfbeZcXaVXTXTWSWQVPUPTRVWZacededbaYXVVUTURURWRYUaXdaebdZbWZTWSURUUVXVaXdXdYeZeZ",
    "fafafZeZcWaVWTUUTUSWTXVZYdcgeificfYaTXRVRVVXXYYZYZYZYZZZZXYUYTYTZWbYdZeZdYcYbYdZecedccZbXaUZUZTZTaVaXeahdjfkfhdcbZZWYVYW",
    "ZYbZdadZcXbWbVaUYUXWXXYXaYbZbabaaaYaXcYeYeYcVZTWQVQVRWUZWbZdddgeieicfYbUXRWSXUbXdYdYcXaYaaZaZZWXWWUWVYWaYbXbVaUZVaYdbebc",
    "YYTUPROQQQRRVUZWcZgciejehaeXaTXRVSWUXXYZXbWaWbWaWcXcYdYcWbWbVaXZYZZZZZZZbcddfddaaVWQTNSOURYWbZcbdbecfbebcYXWSURWSYUaWbWa",
    "VZUZVaWcYeadabaZaYaWaXbXaWbYcafbhbgadXZTUSSRSSTVWYZacdeedfbeZcWaUXSWSWRWSWSXSWTWUWWXZYbZeZeXcVZTXRWSXTYUaXcZdadccdZaWWST",
    "PROSRXVbYfafafbfbecdabYYWWUUTUTUVTVRVRWSYVbYebgbfZbWYTWRVSUTUWUYWbYeYeZdXcVZTXSXRXTZWbabcbdbdacadacbdbeacXaUYSXSWTWVXWYX",
    "ZZdbfegeedZZUXSWSYVbXcXbWaVZUZUZVYVXVVXVZXdYeaeYcWaUZUaWcXdZdYaYXXWXVXVXWXWYXaadbfchbfZcWZVXVXVYXaXaXZWXVVVTVRWRWRXSYTZV",
    "bWbWbWaUYTXUVVWYXbWZUXSVQTPUQVRXTZUbWcYcbccbaYXVTTSSUVXWaWZUYSXRXSXTYUXVXUXTYUYWYWXXTVRVQXTaWcXbVZSVOSNRNSPTSVVVYXaYdZdZ",
    "dZbWZUYSXSYTZVZWYWXVVVVWWXZaacccbdZcXbWbWbWaVZVZXbZdaeadYZVUSQSQWSZWcYdYeYeZeZfZdYcWYVWWXYXaXbXZVYTWVYWbYeafbfadZbZaYZYZ",
    "YZXZYabcdceacWaUXRWRVRWT"
  ].join("");
  function solarTermCorrectionMinutes(year, index) {
    if (year < SOLAR_TERM_DATA_MIN_YEAR || year > SOLAR_TERM_DATA_MAX_YEAR) return 0;
    return ALPHABET.indexOf(PACKED[(year - SOLAR_TERM_DATA_MIN_YEAR) * 24 + index]) - OFFSET;
  }

  // ../repo/src/astro/sun-longitude.ts
  var DEG2RAD = Math.PI / 180;
  var RAD2DEG = 180 / Math.PI;
  function julianDayFromMs(ms) {
    return ms / 864e5 + 24405875e-1;
  }
  function normalizeDegrees(deg) {
    const d = deg % 360;
    return d < 0 ? d + 360 : d;
  }
  function solarElements(jd) {
    const T = (jd - 2451545) / 36525;
    const L0 = normalizeDegrees(280.46646 + 36000.76983 * T + 3032e-7 * T * T);
    const M = 357.52911 + 35999.05029 * T - 1537e-7 * T * T;
    const e = 0.016708634 - 42037e-9 * T - 1267e-10 * T * T;
    const Mrad = M * DEG2RAD;
    const C = (1.914602 - 4817e-6 * T - 14e-6 * T * T) * Math.sin(Mrad) + (0.019993 - 101e-6 * T) * Math.sin(2 * Mrad) + 289e-6 * Math.sin(3 * Mrad);
    const epsilon0 = 23 + 26 / 60 + 21.448 / 3600 - 46.815 / 3600 * T - 59e-5 / 3600 * T * T + 1813e-6 / 3600 * T * T * T;
    return { L0, M, e, C, epsilon: epsilon0, T };
  }
  function apparentSolarLongitude(ms) {
    const jd = julianDayFromMs(ms);
    const { L0, C, T } = solarElements(jd);
    const trueLong = L0 + C;
    const omega = 125.04 - 1934.136 * T;
    const apparent = trueLong - 569e-5 - 478e-5 * Math.sin(omega * DEG2RAD);
    return normalizeDegrees(apparent);
  }
  function equationOfTimeMinutes(ms) {
    const jd = julianDayFromMs(ms);
    const { L0, M, e, epsilon } = solarElements(jd);
    const epsRad = epsilon * DEG2RAD;
    const y = Math.tan(epsRad / 2) ** 2;
    const L0rad = L0 * DEG2RAD;
    const Mrad = M * DEG2RAD;
    const E = y * Math.sin(2 * L0rad) - 2 * e * Math.sin(Mrad) + 4 * e * y * Math.sin(Mrad) * Math.cos(2 * L0rad) - 0.5 * y * y * Math.sin(4 * L0rad) - 1.25 * e * e * Math.sin(2 * Mrad);
    return E * RAD2DEG * 4;
  }
  function solveSolarLongitudeInstant(targetLongitude, guessMs) {
    let ms = guessMs;
    const degPerDay = 360 / 365.2422;
    for (let i = 0; i < 8; i++) {
      const current = apparentSolarLongitude(ms);
      let diff = (current - targetLongitude + 540) % 360 - 180;
      if (Math.abs(diff) < 1e-7) break;
      ms -= diff / degPerDay * 864e5;
    }
    return ms;
  }

  // ../repo/src/time/korea-timezone.ts
  var STANDARD_EPOCHS = [
    { year: 1908, month: 4, day: 1, offsetMin: 510 },
    { year: 1912, month: 1, day: 1, offsetMin: 540 },
    { year: 1954, month: 3, day: 21, offsetMin: 510 },
    { year: 1961, month: 8, day: 10, offsetMin: 540 }
  ];
  var DEFAULT_OFFSET_MIN = 540;
  var DST_INTERVALS = [
    { start: { y: 1948, mo: 6, d: 1, h: 0 }, end: { y: 1948, mo: 9, d: 13, h: 0 } },
    { start: { y: 1949, mo: 4, d: 3, h: 0 }, end: { y: 1949, mo: 9, d: 11, h: 0 } },
    { start: { y: 1950, mo: 4, d: 1, h: 0 }, end: { y: 1950, mo: 9, d: 10, h: 0 } },
    { start: { y: 1951, mo: 5, d: 6, h: 0 }, end: { y: 1951, mo: 9, d: 9, h: 0 } },
    { start: { y: 1955, mo: 5, d: 5, h: 0 }, end: { y: 1955, mo: 9, d: 9, h: 0 } },
    { start: { y: 1956, mo: 5, d: 20, h: 0 }, end: { y: 1956, mo: 9, d: 30, h: 0 } },
    { start: { y: 1957, mo: 5, d: 5, h: 0 }, end: { y: 1957, mo: 9, d: 22, h: 0 } },
    { start: { y: 1958, mo: 5, d: 4, h: 0 }, end: { y: 1958, mo: 9, d: 21, h: 0 } },
    { start: { y: 1959, mo: 5, d: 3, h: 0 }, end: { y: 1959, mo: 9, d: 20, h: 0 } },
    { start: { y: 1960, mo: 5, d: 1, h: 0 }, end: { y: 1960, mo: 9, d: 18, h: 0 } },
    { start: { y: 1987, mo: 5, d: 10, h: 2 }, end: { y: 1987, mo: 10, d: 11, h: 3 } },
    { start: { y: 1988, mo: 5, d: 8, h: 2 }, end: { y: 1988, mo: 10, d: 9, h: 3 } }
  ];
  function key(y, mo, d, h) {
    return ((y * 12 + (mo - 1)) * 31 + (d - 1)) * 24 + h;
  }
  function standardOffsetMin(y, mo, d) {
    const k = key(y, mo, d, 0);
    let offset = DEFAULT_OFFSET_MIN;
    for (const e of STANDARD_EPOCHS) {
      if (k >= key(e.year, e.month, e.day, 0)) {
        offset = e.offsetMin;
      } else {
        break;
      }
    }
    return offset;
  }
  function isDst(y, mo, d, h) {
    const k = key(y, mo, d, h);
    for (const iv of DST_INTERVALS) {
      if (k >= key(iv.start.y, iv.start.mo, iv.start.d, iv.start.h) && k < key(iv.end.y, iv.end.mo, iv.end.d, iv.end.h)) {
        return true;
      }
    }
    return false;
  }
  function koreaCivilOffsetMin(y, mo, d, h) {
    const base = standardOffsetMin(y, mo, d);
    return base + (isDst(y, mo, d, h) ? 60 : 0);
  }

  // ../repo/src/time/true-solar-time.ts
  var MINUTE_MS = 6e4;
  var KST_STANDARD_MERIDIAN = 135;
  var KST_OFFSET_MIN = 540;
  var DEFAULT_LONGITUDE = 127.5;
  function resolveInstant(year, month, day, hour, minute, options) {
    const wallMs = Date.UTC(year, month - 1, day, hour, minute, 0);
    if (!options) {
      const instantUTCms2 = wallMs - KST_OFFSET_MIN * MINUTE_MS;
      const apparentMs2 = instantUTCms2 + KST_STANDARD_MERIDIAN * 4 * MINUTE_MS;
      return { instantUTCms: instantUTCms2, apparentMs: apparentMs2 };
    }
    const longitude = options.longitude ?? DEFAULT_LONGITUDE;
    const applyEoT = options.applyEquationOfTime ?? true;
    const applyDst = options.applyHistoricalDst ?? true;
    const civilOffsetMin = applyDst ? koreaCivilOffsetMin(year, month, day, hour) : KST_OFFSET_MIN;
    const instantUTCms = wallMs - civilOffsetMin * MINUTE_MS;
    const eotMin = applyEoT ? equationOfTimeMinutes(instantUTCms) : 0;
    const apparentMs = instantUTCms + (longitude * 4 + eotMin) * MINUTE_MS;
    return { instantUTCms, apparentMs };
  }

  // ../repo/src/ganji.ts
  function ganjiIndexOf(stemIndex, branchIndex) {
    if ((stemIndex - branchIndex) % 2 !== 0) {
      throw new RangeError(
        `존재하지 않는 천간·지지 조합입니다: ${HEAVENLY_STEMS[stemIndex]}${EARTHLY_BRANCHES[branchIndex]}`
      );
    }
    return ((6 * stemIndex - 5 * branchIndex) % 60 + 60) % 60;
  }
  function pillarFromGanji(ganjiIndex) {
    return {
      heavenlyStem: HEAVENLY_STEMS[ganjiIndex % 10],
      earthlyBranch: EARTHLY_BRANCHES[ganjiIndex % 12]
    };
  }

  // ../repo/src/astro/solar-terms.ts
  var SOLAR_TERM_MIN_YEAR = 100;
  var SOLAR_TERM_MAX_YEAR = 9999;
  var MS_PER_MINUTE = 6e4;
  var SOLAR_TERM_CACHE = /* @__PURE__ */ new Map();
  function assertSolarTermYear(year) {
    assertIntegerInRange(year, SOLAR_TERM_MIN_YEAR, SOLAR_TERM_MAX_YEAR, "절기 연도(year)");
  }
  var SOLAR_TERM_NAMES = [
    "소한",
    "대한",
    "입춘",
    "우수",
    "경칩",
    "춘분",
    "청명",
    "곡우",
    "입하",
    "소만",
    "망종",
    "하지",
    "소서",
    "대서",
    "입추",
    "처서",
    "백로",
    "추분",
    "한로",
    "상강",
    "입동",
    "소설",
    "대설",
    "동지"
  ];
  var SOLAR_TERM_NAMES_HANJA = [
    "小寒",
    "大寒",
    "立春",
    "雨水",
    "驚蟄",
    "春分",
    "淸明",
    "穀雨",
    "立夏",
    "小滿",
    "芒種",
    "夏至",
    "小暑",
    "大暑",
    "立秋",
    "處暑",
    "白露",
    "秋分",
    "寒露",
    "霜降",
    "立冬",
    "小雪",
    "大雪",
    "冬至"
  ];
  var LICHUN_INDEX = 2;
  function solarTermLongitude(index) {
    assertIntegerInRange(index, 0, 23, "절기 인덱스(index)");
    return (285 + 15 * index) % 360;
  }
  function solarTermInstantMs(year, index) {
    assertSolarTermYear(year);
    const target = solarTermLongitude(index);
    const cacheKey = year * 24 + index;
    const cached = SOLAR_TERM_CACHE.get(cacheKey);
    if (cached !== void 0) return cached;
    const month = Math.floor(index / 2);
    const guessMs = Date.UTC(year, month, 15, 0, 0, 0);
    const meeusMin = Math.round(solveSolarLongitudeInstant(target, guessMs) / MS_PER_MINUTE);
    const instantMs = (meeusMin + solarTermCorrectionMinutes(year, index)) * MS_PER_MINUTE;
    SOLAR_TERM_CACHE.set(cacheKey, instantMs);
    return instantMs;
  }
  function getSolarTerm(year, index) {
    const ms = solarTermInstantMs(year, index);
    return {
      index,
      name: SOLAR_TERM_NAMES[index],
      hanja: SOLAR_TERM_NAMES_HANJA[index],
      date: new Date(ms)
    };
  }
  function getSolarTermsOfYear(year) {
    return Array.from({ length: 24 }, (_, i) => getSolarTerm(year, i));
  }
  function sajuYearForInstant(instantMs, calendarYear) {
    assertFiniteNumber(instantMs, "절대 순간(instantMs)");
    const lichunMs = solarTermInstantMs(calendarYear, LICHUN_INDEX);
    return instantMs < lichunMs ? calendarYear - 1 : calendarYear;
  }
  var JEOL_TO_MONTH = [
    [2, 1],
    [4, 2],
    [6, 3],
    [8, 4],
    [10, 5],
    [12, 6],
    [14, 7],
    [16, 8],
    [18, 9],
    [20, 10],
    [22, 11],
    [0, 12]
  ];
  function sajuMonthForInstant(instantMs) {
    assertFiniteNumber(instantMs, "절대 순간(instantMs)");
    const year = new Date(instantMs).getUTCFullYear();
    let bestBoundary = -Infinity;
    let month = 12;
    for (const yr of [year - 1, year, year + 1]) {
      for (const [index, mon] of JEOL_TO_MONTH) {
        const boundary = solarTermInstantMs(yr, index);
        if (boundary <= instantMs && boundary > bestBoundary) {
          bestBoundary = boundary;
          month = mon;
        }
      }
    }
    return month;
  }

  // ../repo/src/pillars.ts
  var MS_PER_DAY2 = 864e5;
  function mod(n, m) {
    return (n % m + m) % m;
  }
  function getYearPillar(sajuYear) {
    return {
      heavenlyStem: HEAVENLY_STEMS[mod(sajuYear - 4, 10)],
      earthlyBranch: EARTHLY_BRANCHES[mod(sajuYear - 4, 12)]
    };
  }
  function getMonthPillar(sajuYear, monthNumber) {
    const yearStem = mod(sajuYear - 4, 10);
    const yearStemMod5 = yearStem % 5;
    const monthStemIndex = (yearStemMod5 * 2 + monthNumber + 1) % 10;
    return {
      heavenlyStem: HEAVENLY_STEMS[monthStemIndex],
      earthlyBranch: MONTH_BRANCHES[monthNumber]
    };
  }
  function ganjiIndexForDate(year, month, day) {
    const anchorMs = Date.UTC(DAY_PILLAR_ANCHOR.year, DAY_PILLAR_ANCHOR.month - 1, DAY_PILLAR_ANCHOR.day);
    const targetMs = Date.UTC(year, month - 1, day);
    const daysDiff = Math.round((targetMs - anchorMs) / MS_PER_DAY2);
    return mod(DAY_PILLAR_ANCHOR.ganjiIndex + daysDiff, 60);
  }
  function computeDayPillar(apparentMs, dayBoundary) {
    const d = new Date(apparentMs);
    const baseGanji = ganjiIndexForDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    const isLateZi = d.getUTCHours() >= 23;
    const nextGanji = (baseGanji + 1) % 60;
    let dayGanji = baseGanji;
    let hourStemGanji = baseGanji;
    if (isLateZi) {
      if (dayBoundary === "jasi") {
        dayGanji = nextGanji;
        hourStemGanji = nextGanji;
      } else if (dayBoundary === "splitJasi") {
        hourStemGanji = nextGanji;
      }
    }
    return { pillar: pillarFromGanji(dayGanji), dayStemIndex: hourStemGanji % 10 };
  }
  function shichenForApparent(apparentMs) {
    const d = new Date(apparentMs);
    const totalMinutes = d.getUTCHours() * 60 + d.getUTCMinutes();
    return Math.floor((totalMinutes + 60) % 1440 / 120);
  }
  function getHourPillar(dayStemIndex, shichen) {
    const hourStemBase = dayStemIndex % 5 * 2;
    const hourStemIndex = (hourStemBase + shichen) % 10;
    return {
      heavenlyStem: HEAVENLY_STEMS[hourStemIndex],
      earthlyBranch: EARTHLY_BRANCHES[shichen]
    };
  }
  function computeFourPillars(resolved, calendarYear, dayBoundary) {
    const sajuYear = sajuYearForInstant(resolved.instantUTCms, calendarYear);
    const monthNumber = sajuMonthForInstant(resolved.instantUTCms);
    const yearPillar = getYearPillar(sajuYear);
    const monthPillar = getMonthPillar(sajuYear, monthNumber);
    const { pillar: dayPillar, dayStemIndex } = computeDayPillar(resolved.apparentMs, dayBoundary);
    const shichen = shichenForApparent(resolved.apparentMs);
    const hourPillar = getHourPillar(dayStemIndex, shichen);
    return { year: yearPillar, month: monthPillar, day: dayPillar, hour: hourPillar };
  }

  // ../repo/src/features/ten-gods.ts
  function getTenGod(dayMaster, target) {
    const dayEl = getHeavenlyStemElement(dayMaster);
    const targetEl = getHeavenlyStemElement(target);
    const sameYinYang = getHeavenlyStemYinYang(dayMaster) === getHeavenlyStemYinYang(target);
    if (targetEl === dayEl) {
      return sameYinYang ? "비견" : "겁재";
    }
    if (ELEMENT_GENERATES[dayEl] === targetEl) {
      return sameYinYang ? "식신" : "상관";
    }
    if (ELEMENT_CONTROLS[dayEl] === targetEl) {
      return sameYinYang ? "편재" : "정재";
    }
    if (ELEMENT_CONTROLS[targetEl] === dayEl) {
      return sameYinYang ? "편관" : "정관";
    }
    return sameYinYang ? "편인" : "정인";
  }
  function getBranchTenGod(dayMaster, branch) {
    assertEarthlyBranch(branch);
    return getTenGod(dayMaster, BRANCH_MAIN_STEM[branch]);
  }
  function getTenGodChart(pillars) {
    const dayMaster = pillars.day.heavenlyStem;
    return {
      year: {
        stem: getTenGod(dayMaster, pillars.year.heavenlyStem),
        branch: getBranchTenGod(dayMaster, pillars.year.earthlyBranch)
      },
      month: {
        stem: getTenGod(dayMaster, pillars.month.heavenlyStem),
        branch: getBranchTenGod(dayMaster, pillars.month.earthlyBranch)
      },
      day: {
        stem: "일간",
        branch: getBranchTenGod(dayMaster, pillars.day.earthlyBranch)
      },
      hour: {
        stem: getTenGod(dayMaster, pillars.hour.heavenlyStem),
        branch: getBranchTenGod(dayMaster, pillars.hour.earthlyBranch)
      }
    };
  }

  // ../repo/src/features/void-branches.ts
  function getVoidBranches(dayStem, dayBranch) {
    assertHeavenlyStem(dayStem, "일간(dayStem)");
    assertEarthlyBranch(dayBranch, "일지(dayBranch)");
    const dayGanji = ganjiIndexOf(HEAVENLY_STEMS.indexOf(dayStem), EARTHLY_BRANCHES.indexOf(dayBranch));
    const xunStartBranch = (dayGanji - dayGanji % 10) % 12;
    return [
      EARTHLY_BRANCHES[(xunStartBranch + 10) % 12],
      EARTHLY_BRANCHES[(xunStartBranch + 11) % 12]
    ];
  }

  // ../repo/src/features/luck-pillars.ts
  var MS_PER_DAY3 = 864e5;
  var JEOL_INDICES = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];
  function collectJeolInstants(birthYear) {
    const result = [];
    for (let y = birthYear - 1; y <= birthYear + 1; y++) {
      for (const idx of JEOL_INDICES) {
        result.push(solarTermInstantMs(y, idx));
      }
    }
    return result.sort((a, b) => a - b);
  }
  function getLuckPillars(params) {
    const { instantUTCms, birthYear, monthPillar, sajuYearStemIndex, gender, count = 10 } = params;
    assertFiniteNumber(instantUTCms, "출생 절대 순간(instantUTCms)");
    assertIntegerInRange(birthYear, 101, 9998, "입력 양력 연도(birthYear)");
    assertPillar(monthPillar, "월주(monthPillar)");
    assertIntegerInRange(sajuYearStemIndex, 0, 9, "사주 연간 인덱스(sajuYearStemIndex)");
    assertGender(gender);
    assertIntegerInRange(count, 1, 120, "대운 개수(count)");
    const yangYear = sajuYearStemIndex % 2 === 0;
    const male = gender === "male";
    const forward = yangYear && male || !yangYear && !male;
    const jeols = collectJeolInstants(birthYear);
    let days;
    if (forward) {
      const next = jeols.find((ms) => ms > instantUTCms);
      days = next ? (next - instantUTCms) / MS_PER_DAY3 : 0;
    } else {
      const prev = [...jeols].reverse().find((ms) => ms <= instantUTCms);
      days = prev ? (instantUTCms - prev) / MS_PER_DAY3 : 0;
    }
    const startAge = Math.max(1, Math.round(days / 3));
    let startYears = Math.floor(days / 3);
    const remMonths = (days - startYears * 3) * 4;
    let startMonths = Math.floor(remMonths);
    let startDays = Math.round((remMonths - startMonths) * 30);
    if (startDays >= 30) {
      startDays -= 30;
      startMonths += 1;
    }
    if (startMonths >= 12) {
      startMonths -= 12;
      startYears += 1;
    }
    const monthGanji = ganjiIndexOf(
      HEAVENLY_STEMS.indexOf(monthPillar.heavenlyStem),
      EARTHLY_BRANCHES.indexOf(monthPillar.earthlyBranch)
    );
    const pillars = [];
    for (let i = 0; i < count; i++) {
      const step = i + 1;
      const ganji = forward ? (monthGanji + step) % 60 : ((monthGanji - step) % 60 + 60) % 60;
      const pillar = pillarFromGanji(ganji);
      pillars.push({
        age: startAge + i * 10,
        pillar,
        korean: `${pillar.heavenlyStem}${pillar.earthlyBranch}`
      });
    }
    return { forward, startAge, startYears, startMonths, startDays, pillars };
  }

  // ../repo/src/index.ts
  function validateBirthInfo(birthInfo) {
    if (birthInfo === null || typeof birthInfo !== "object") {
      throw new TypeError("생년월일시 정보(birthInfo)는 객체여야 합니다.");
    }
    const { year, month, day, hour, minute } = birthInfo;
    if (birthInfo.isLunar !== void 0) {
      assertBoolean(birthInfo.isLunar, "음력 여부(isLunar)");
    }
    if (birthInfo.isLeapMonth !== void 0) {
      assertBoolean(birthInfo.isLeapMonth, "윤달 여부(isLeapMonth)");
    }
    if (birthInfo.dayBoundary !== void 0) {
      assertDayBoundary(birthInfo.dayBoundary);
    }
    if (birthInfo.gender !== void 0) {
      assertGender(birthInfo.gender);
    }
    if (birthInfo.trueSolarTime !== void 0) {
      const { trueSolarTime } = birthInfo;
      if (trueSolarTime === null || typeof trueSolarTime !== "object" || Array.isArray(trueSolarTime)) {
        throw new TypeError("진태양시 옵션(trueSolarTime)은 객체여야 합니다.");
      }
      if (trueSolarTime.longitude !== void 0) {
        assertFiniteNumber(trueSolarTime.longitude, "출생지 경도(trueSolarTime.longitude)");
        if (trueSolarTime.longitude < -180 || trueSolarTime.longitude > 180) {
          throw new RangeError(
            `출생지 경도(trueSolarTime.longitude)는 -180~180 범위여야 합니다: ${trueSolarTime.longitude}`
          );
        }
      }
      assertOptionalBoolean(
        trueSolarTime.applyEquationOfTime,
        "균시차 보정 여부(trueSolarTime.applyEquationOfTime)"
      );
      assertOptionalBoolean(
        trueSolarTime.applyHistoricalDst,
        "과거 표준시·서머타임 보정 여부(trueSolarTime.applyHistoricalDst)"
      );
    }
    const minYear = SOLAR_TERM_DATA_MIN_YEAR;
    const maxYear = birthInfo.isLunar ? LUNAR_MAX_YEAR : SOLAR_TERM_DATA_MAX_YEAR;
    if (!Number.isInteger(year) || year < minYear || year > maxYear) {
      throw new RangeError(`연도(year)는 ${minYear}~${maxYear} 정수여야 합니다: ${year}`);
    }
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
      throw new RangeError(`시(hour)는 0~23 정수여야 합니다: ${hour}`);
    }
    if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
      throw new RangeError(`분(minute)은 0~59 정수여야 합니다: ${minute}`);
    }
    if (birthInfo.isLunar) {
      if (!Number.isInteger(month) || month < 1 || month > 12) {
        throw new RangeError(`월(month)은 1~12 정수여야 합니다: ${month}`);
      }
      if (!Number.isInteger(day) || day < 1 || day > 30) {
        throw new RangeError(`음력 일(day)은 1~30 정수여야 합니다: ${day}`);
      }
    } else if (!isValidSolarDate(year, month, day)) {
      throw new RangeError(`유효하지 않은 양력 날짜입니다: ${year}-${month}-${day}`);
    }
  }
  function hanjaOf(pillar) {
    return HEAVENLY_STEMS_HANJA[HEAVENLY_STEMS.indexOf(pillar.heavenlyStem)] + EARTHLY_BRANCHES_HANJA[EARTHLY_BRANCHES.indexOf(pillar.earthlyBranch)];
  }
  function elementOf(pillar) {
    return {
      stem: getHeavenlyStemElement(pillar.heavenlyStem),
      branch: getEarthlyBranchElement(pillar.earthlyBranch)
    };
  }
  function yinYangOf(pillar) {
    return {
      stem: getHeavenlyStemYinYang(pillar.heavenlyStem),
      branch: getEarthlyBranchYinYang(pillar.earthlyBranch)
    };
  }
  function calculateFourPillars(birthInfo) {
    validateBirthInfo(birthInfo);
    const { hour, minute } = birthInfo;
    let { year, month, day } = birthInfo;
    if (birthInfo.isLunar) {
      const solar = lunarToSolar(year, month, day, birthInfo.isLeapMonth ?? false);
      year = solar.year;
      month = solar.month;
      day = solar.day;
    }
    const resolved = resolveInstant(year, month, day, hour, minute, birthInfo.trueSolarTime);
    const dayBoundary = birthInfo.dayBoundary ?? "midnight";
    const pillars = computeFourPillars(resolved, year, dayBoundary);
    const fourPillars = {
      year: pillars.year,
      month: pillars.month,
      day: pillars.day,
      hour: pillars.hour
    };
    const tenGods = getTenGodChart(fourPillars);
    const voidBranches = getVoidBranches(pillars.day.heavenlyStem, pillars.day.earthlyBranch);
    let luckPillars;
    if (birthInfo.gender) {
      luckPillars = getLuckPillars({
        instantUTCms: resolved.instantUTCms,
        birthYear: year,
        monthPillar: pillars.month,
        sajuYearStemIndex: HEAVENLY_STEMS.indexOf(pillars.year.heavenlyStem),
        gender: birthInfo.gender
      });
    }
    const yearString = `${pillars.year.heavenlyStem}${pillars.year.earthlyBranch}`;
    const monthString = `${pillars.month.heavenlyStem}${pillars.month.earthlyBranch}`;
    const dayString = `${pillars.day.heavenlyStem}${pillars.day.earthlyBranch}`;
    const hourString = `${pillars.hour.heavenlyStem}${pillars.hour.earthlyBranch}`;
    const yearHanja = hanjaOf(pillars.year);
    const monthHanja = hanjaOf(pillars.month);
    const dayHanja = hanjaOf(pillars.day);
    const hourHanja = hanjaOf(pillars.hour);
    return {
      ...fourPillars,
      yearElement: elementOf(pillars.year),
      monthElement: elementOf(pillars.month),
      dayElement: elementOf(pillars.day),
      hourElement: elementOf(pillars.hour),
      yearYinYang: yinYangOf(pillars.year),
      monthYinYang: yinYangOf(pillars.month),
      dayYinYang: yinYangOf(pillars.day),
      hourYinYang: yinYangOf(pillars.hour),
      yearString,
      monthString,
      dayString,
      hourString,
      yearHanja,
      monthHanja,
      dayHanja,
      hourHanja,
      tenGods,
      voidBranches,
      luckPillars,
      toString() {
        return fourPillarsToString(fourPillars);
      },
      toObject() {
        return { year: yearString, month: monthString, day: dayString, hour: hourString };
      },
      toHanjaObject() {
        return {
          year: { korean: yearString, hanja: yearHanja },
          month: { korean: monthString, hanja: monthHanja },
          day: { korean: dayString, hanja: dayHanja },
          hour: { korean: hourString, hanja: hourHanja }
        };
      },
      toHanjaString() {
        return `${yearHanja}年柱, ${monthHanja}月柱, ${dayHanja}日柱, ${hourHanja}時柱`;
      }
    };
  }
  function fourPillarsToString(fourPillars) {
    const { year, month, day, hour } = fourPillars;
    assertPillar(year, "year");
    assertPillar(month, "month");
    assertPillar(day, "day");
    assertPillar(hour, "hour");
    return [
      `${year.heavenlyStem}${year.earthlyBranch}연주`,
      `${month.heavenlyStem}${month.earthlyBranch}월주`,
      `${day.heavenlyStem}${day.earthlyBranch}일주`,
      `${hour.heavenlyStem}${hour.earthlyBranch}시주`
    ].join(", ");
  }
  return __toCommonJS(index_exports);
})();
/**
 * 만세력(萬歲曆) 계산 라이브러리
 * Korean Saju (Four Pillars) and Manseryeok calculation library
 *
 * @author Yoohyojun
 * @license MIT
 */
