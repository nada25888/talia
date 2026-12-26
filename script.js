const opportunities = [
  {
    title: "Technovation Challenge (Students)",
    category: "competition",
    meta: "برمجة وريادة أعمال · دولي · 8–18 سنة · آخر موعد: 11 مارس 2027",
    url: "https://technovationchallenge.org"
  },
  {
    title: "Technovation Challenge (Mentor)",
    category: "volunteering",
    meta: "تطوع وإرشاد · دولي · 18+ · موسم 2026–2027",
    url: "https://technovationchallenge.org"
  },
  {
    title: "The Earth Prize 2027",
    category: "competition",
    meta: "بيئة واستدامة · دولي · آخر موعد: 10 يناير 2027",
    url: "https://opportunitiescircle.com"
  },
  {
    title: "Diamond Challenge",
    category: "competition",
    meta: "ريادة أعمال · 14–18 سنة · آخر موعد: 14 يناير 2027",
    url: "https://scholarshipinfocenter.com"
  },
  {
    title: "Dear United Nations Youth Speech",
    category: "competition",
    meta: "خطابية أونلاين · 20 سنة فأقل · آخر موعد: 15 يناير 2027",
    url: "https://instagram.com"
  },
  {
    title: "St. Gallen Global Ideas 2027",
    category: "competition",
    meta: "أفكار وابتكار · دولي · آخر موعد: 1 فبراير 2027",
    url: "https://opportunitiescircle.com"
  },
  {
    title: "iF Design Student Award 2027",
    category: "competition",
    meta: "تصميم · دولي · آخر موعد: 3 فبراير 2027",
    url: "https://opportunitiescircle.com"
  },
  {
    title: "Blue Ocean Competition",
    category: "competition",
    meta: "ريادة أعمال أونلاين · ثانوي · آخر موعد: 21 فبراير 2027",
    url: "https://internationalfinanceacademy.com"
  },
  {
    title: "CERN Beamline for Schools",
    category: "competition",
    meta: "فيزياء · ثانوي · آخر موعد: 12 مارس 2027",
    url: "https://highschoolopportunity.org"
  },
  {
    title: "UN Online Volunteering",
    category: "volunteering",
    meta: "تطوع أونلاين · 18+ · مفتوح طول العام",
    url: "https://unv.org"
  }
];

const listEl = document.getElementById("oppList");
const countEl = document.getElementById("openCount");
const chips = document.querySelectorAll(".chip");
const menuBtn = document.getElementById("menuBtn");
const drawer = document.getElementById("drawer");

function render(filter) {
  const items = opportunities.filter((item) => filter === "all" || item.category === filter);
  countEl.textContent = opportunities.length;
  listEl.innerHTML = items
    .map(
      (item) => `
      <a class="opp-row" href="${item.url}" target="_blank" rel="noopener noreferrer">
        <div class="opp-top">
          <span class="opp-title">${item.title}</span>
          <span class="opp-arrow">←</span>
        </div>
        <div class="opp-meta">${item.meta}</div>
      </a>
    `
    )
    .join("");
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    render(chip.dataset.filter);
  });
});

menuBtn.addEventListener("click", () => {
  const isHidden = drawer.hasAttribute("hidden");
  drawer.toggleAttribute("hidden", !isHidden);
  menuBtn.setAttribute("aria-expanded", String(isHidden));
});

drawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    drawer.setAttribute("hidden", "");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

render("all");

