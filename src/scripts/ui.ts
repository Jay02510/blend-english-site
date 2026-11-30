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
