export const site = {
  nameKo: "블렌딩어학원",
  nameEn: "BLEND ENGLISH INSTITUTE",
  director: "신현아",
  phoneDisplay: "02-2236-4100",
  phoneTel: "tel:+82222364100",
  phoneSchema: "+82-2-2236-4100",
  postalCode: "04590",
  streetKo: "서울특별시 중구 다산로22길 14, 명진빌딩 1–3층",
  lotKo: "신당동 333-7",
  streetEn: "Myungjin Building 1–3F, 14 Dasan-ro 22-gil, Sindang-dong, Jung-gu, Seoul 04590",
  lat: 37.5574,
  lng: 127.01306,
  blog: "https://blog.naver.com/blendenglish",
  kakao: "https://pf.kakao.com/_placeholder",
  naverBooking: "https://booking.naver.com/",
  talkTalk: "https://talk.naver.com/",
  naverMap:
    "https://map.naver.com/p/search/" +
    encodeURIComponent("서울특별시 중구 다산로22길 14 블렌딩어학원"),
  kakaoMap: "https://map.kakao.com/link/to/블렌딩어학원,37.55740,127.01306",
  googleDir:
    "https://www.google.com/maps/dir/?api=1&destination=37.55740,127.01306&travelmode=walking",
  mapEmbed: "https://maps.google.com/maps?q=37.55740,127.01306&z=16&hl=ko&output=embed",
  naverVerification: "NAVER_SITE_VERIFICATION_PLACEHOLDER",
} as const;

export const ages = [
  { value: "5", ko: "5세", en: "Age 5", markKo: "5세", markEn: "5", id: "age-5" },
  { value: "6", ko: "6세", en: "Age 6", markKo: "6세", markEn: "6", id: "age-6" },
  { value: "7", ko: "7세", en: "Age 7", markKo: "7세", markEn: "7", id: "age-7" },
  { value: "elem", ko: "초등", en: "Elementary", markKo: "초등", markEn: "Elem", id: "age-elem" },
] as const;

export const nav = [
  { href: "/about", ko: "소개", en: "About" },
  { href: "/programs", ko: "프로그램", en: "Programs" },
  { href: "/debate", ko: "토론", en: "Debate" },
  { href: "/teachers", ko: "교사", en: "Teachers" },
  { href: "/visit", ko: "오시는 길", en: "Visit" },
  { href: "/faq", ko: "질문", en: "FAQ" },
] as const;

export const footerNav = [
  ...nav,
  { href: "/consult", ko: "상담 예약", en: "Consult" },
] as const;

export type NavItem = (typeof nav)[number];
