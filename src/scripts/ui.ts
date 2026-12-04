type Lang = "ko" | "en";

const root = document.documentElement;

const copy = {
  ko: {
    age: "자녀 나이를 골라 주세요.",
    name: "성함을 두 글자 이상 입력해 주세요.",
    phone: "연락 가능한 전화번호를 입력해 주세요.",
  },
  en: {
    age: "Choose your child’s age.",
    name: "Enter the parent’s name.",
    phone: "Enter a phone number we can call.",
  },
} as const;

let consultKey: keyof (typeof copy)["ko"] | "" = "";

function lang(): Lang {
  return root.lang === "en" ? "en" : "ko";
}

function paintLangButtons(current: Lang) {
  document.querySelectorAll<HTMLButtonElement>("[data-set-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.setLang === current ? "true" : "false");
  });
}

function paintConsultError() {
  const alert = document.querySelector<HTMLElement>("#consult-alert");
  if (!alert) return;
  if (!consultKey) {
    alert.hidden = true;
    alert.textContent = "";
    return;
  }
  alert.hidden = false;
  alert.textContent = copy[lang()][consultKey];
}

function setLang(next: Lang) {
  root.lang = next;
  try {
    localStorage.setItem("blend-lang", next);
  } catch {
    /* private mode */
  }
  const title = next === "en" ? root.dataset.titleEn : root.dataset.titleKo;
  if (title) document.title = title;
  paintLangButtons(next);
  paintConsultError();
  document.querySelector<HTMLButtonElement>('.day [aria-selected="true"]')?.click();
}

document.querySelectorAll<HTMLButtonElement>("[data-set-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setLang(btn.dataset.setLang === "en" ? "en" : "ko");
  });
});

setLang(lang());

const navDialog = document.querySelector<HTMLDialogElement>("#nav-dialog");
const navOpen = document.querySelector<HTMLButtonElement>("#nav-open");
navOpen?.addEventListener("click", () => {
  navDialog?.showModal();
  navOpen.setAttribute("aria-expanded", "true");
});
navDialog?.addEventListener("close", () => {
  navOpen?.setAttribute("aria-expanded", "false");
});
navDialog?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navDialog.close());
});

const heroForm = document.querySelector<HTMLFormElement>("#age-form");
heroForm?.addEventListener("submit", (event) => {
  const error = heroForm.querySelector<HTMLElement>(".form-error");
  const picked = heroForm.querySelector("input[name=age]:checked");
  if (!picked) {
    event.preventDefault();
    if (error) error.hidden = false;
    return;
  }
  if (error) error.hidden = true;
});

const consult = document.querySelector<HTMLFormElement>("#consult-form");
consult?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(consult);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").replace(/\D/g, "");
  const age = String(data.get("age") || "");
  consultKey = "";
  const nameInput = consult.querySelector<HTMLInputElement>("[name=name]");
  const phoneInput = consult.querySelector<HTMLInputElement>("[name=phone]");
  nameInput?.removeAttribute("aria-invalid");
  phoneInput?.removeAttribute("aria-invalid");

  if (!age) consultKey = "age";
  else if (name.length < 2) {
    consultKey = "name";
    nameInput?.setAttribute("aria-invalid", "true");
    nameInput?.focus();
  } else if (phone.length < 8 || phone.length > 12) {
    consultKey = "phone";
    phoneInput?.setAttribute("aria-invalid", "true");
    phoneInput?.focus();
  }

  paintConsultError();
  if (consultKey) return;

  const label = consult.querySelector<HTMLElement>(".btn-label");
  const loading = consult.querySelector<HTMLElement>(".btn-loading");
  const button = consult.querySelector<HTMLButtonElement>("[type=submit]");
  if (button) button.disabled = true;
  if (label) label.hidden = true;
  if (loading) loading.hidden = false;
  consult.setAttribute("aria-busy", "true");

  window.setTimeout(() => {
    consult.hidden = true;
    const success = document.querySelector<HTMLElement>("#consult-success");
    if (success) success.hidden = false;
    success?.focus();
  }, 450);
});

document.querySelector("#consult-reset")?.addEventListener("click", () => {
  consult?.reset();
  consultKey = "";
  paintConsultError();
  consult?.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  const label = consult?.querySelector<HTMLElement>(".btn-label");
  const loading = consult?.querySelector<HTMLElement>(".btn-loading");
  const button = consult?.querySelector<HTMLButtonElement>("[type=submit]");
  if (button) button.disabled = false;
  if (label) label.hidden = false;
  if (loading) loading.hidden = true;
  consult?.removeAttribute("aria-busy");
  if (consult) consult.hidden = false;
  document.querySelector<HTMLElement>("#consult-success")?.setAttribute("hidden", "");
  const params = new URLSearchParams(window.location.search);
  const age = params.get("age");
  if (age) {
    const input = consult?.querySelector<HTMLInputElement>(`input[name=age][value="${age}"]`);
    if (input) input.checked = true;
  }
});

const clip = document.querySelector<HTMLDialogElement>("#clip-dialog");
document.querySelectorAll<HTMLButtonElement>("[data-clip]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = clip?.querySelector("#clip-name");
    if (name) {
      name.textContent = (lang() === "en" ? btn.dataset.clipEn : btn.dataset.clipKo) || "";
    }
    clip?.showModal();
  });
});

const dayCopy: Record<string, { ko: string; en: string }> = {
  open: {
    ko: "소개 글의 운영 시작은 오전 9시입니다. 분 단위 시간표는 공개되지 않았습니다.",
    en: "The introduction opens the day at 9:00. A minute-by-minute timetable was not published.",
  },
  consult: {
    ko: "상담은 평일 오전 9시부터 오후 4시 30분입니다. 2027 설명회는 네이버 예약입니다.",
    en: "Consults run weekdays from 9:00 to 16:30. The 2027 session is booked on Naver.",
  },
  class: {
    ko: "낮의 수업은 읽기, 쓰기, 말하기, 토론입니다. 몇 시에 어떤 축인지는 상담에서 안내합니다.",
    en: "The day’s work is reading, writing, speaking, and debate. Which strand falls at which hour is explained at the consult.",
  },
  close: {
    ko: "운영은 오후 7시 30분에 끝납니다. 매달 한 번은 선생님이 차리는 생일상이 있습니다.",
    en: "The school closes at 19:30. Once a month the teachers set a birthday table.",
  },
};

document.querySelectorAll<HTMLButtonElement>(".day [data-day]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.day || "open";
    document.querySelectorAll<HTMLButtonElement>(".day [data-day]").forEach((other) => {
      other.setAttribute("aria-selected", other === btn ? "true" : "false");
    });
    const slot = document.querySelector("#day-copy");
    const text = dayCopy[key];
    if (slot && text) {
      slot.innerHTML =
        lang() === "en" ? `<span class="lang en">${text.en}</span>` : `<span class="lang ko">${text.ko}</span>`;
    }
  });
});

document.querySelectorAll<HTMLButtonElement>("[data-age]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const age = btn.dataset.age;
    document.querySelectorAll<HTMLButtonElement>("[data-age]").forEach((other) => {
      other.setAttribute("aria-selected", other === btn ? "true" : "false");
    });
    document.querySelectorAll<HTMLElement>("[data-age-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.agePanel !== age;
    });
  });
});

document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((group) => {
  group.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      group.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((other) => {
        other.setAttribute("aria-selected", other === btn ? "true" : "false");
      });
      const rootEl = group.parentElement;
      rootEl?.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.panel !== tab;
      });
    });
  });
});

document.querySelectorAll<HTMLElement>(".carousel").forEach((scroller) => {
  const buttons = document.querySelectorAll<HTMLButtonElement>(`[data-carousel-for="${scroller.id}"]`);
  const sync = () => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    buttons.forEach((btn) => {
      const dir = Number(btn.dataset.dir || "1");
      btn.disabled = dir < 0 ? scroller.scrollLeft <= 2 : scroller.scrollLeft >= max - 2;
    });
  };
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = scroller.querySelector<HTMLElement>(":scope > *");
      if (!card) return;
      const dir = Number(btn.dataset.dir || "1");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scroller.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: reduce ? "auto" : "smooth" });
    });
  });
  scroller.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  sync();
});

const counter = document.querySelector<HTMLElement>("[data-count]");
if (counter && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const target = Number(counter.dataset.count || "0");
  const reduce = () => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      counter.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      reduce();
      io.disconnect();
    }
  });
  io.observe(counter);
}

const parallax = document.querySelector<HTMLElement>(".parallax");
if (parallax && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      const y = Math.max(-24, Math.min(24, window.scrollY * 0.06));
      parallax.style.transform = `translate3d(0, ${y}px, 0)`;
      frame = 0;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
}

const placeholder = document.querySelector<HTMLDialogElement>("#placeholder-dialog");
document.querySelectorAll<HTMLElement>("[data-placeholder]").forEach((el) => {
  el.addEventListener("click", (event) => {
    event.preventDefault();
    const name = placeholder?.querySelector("#placeholder-name");
    const open = placeholder?.querySelector<HTMLAnchorElement>("#placeholder-open");
    if (name) {
      name.textContent =
        (lang() === "en" ? el.dataset.placeholderEn : el.dataset.placeholderKo) || "";
    }
    if (open) {
      if (el instanceof HTMLAnchorElement && el.getAttribute("href")) {
        open.hidden = false;
        open.href = el.href;
      } else {
        open.hidden = true;
      }
    }
    placeholder?.showModal();
  });
});
