document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const isLyrykaActive = [
    "lyryka.html",
    "verbytsya.html",
    "sonyachnyy-hodynnyk.html",
    "dovira.html",
    "svitankove-suholossya.html",
    "neopublikovane.html",
    "publicystyka.html",
    "pisni.html",
    "bibliohrafiya.html"
  ].includes(currentPage);

  const isArkhivActive = [
    "arkhiv.html",
    "foto.html",
    "video.html",
    "spohady.html",
    "presa.html"
  ].includes(currentPage);

  const activeClass = (page) => (currentPage === page ? "active" : "");

  const headerHTML = `
    <header>
      <div class="container header-inner">
        <a href="index.html" class="brand">
          <img src="assets/img/logo.jpg" alt="Логотип сайту Михайла Дубова">
          <div>
            <div class="brand-title">Михайло Дубов</div>
            <div class="brand-sub">Меморіальний сайт-архів (1958–1991)</div>
          </div>
        </a>

        <button class="nav-toggle" id="navToggle" aria-label="Відкрити меню">☰ Меню</button>

        <ul class="nav-menu" id="navMenu">
          <li class="nav-item">
            <a href="index.html" class="nav-link ${activeClass("index.html")}">Головна</a>
          </li>
          <li class="nav-item">
            <a href="biografiya.html" class="nav-link ${activeClass("biografiya.html")}">Біографія</a>
          </li>
          <li class="nav-item has-dropdown">
            <a href="lyryka.html" class="nav-link ${isLyrykaActive ? "active" : ""}">
              Лірика <span class="nav-arrow">▼</span>
            </a>
            <ul class="dropdown">
              <li><a href="lyryka.html" class="${activeClass("lyryka.html")}">Читальна зала</a></li>
              <li class="dropdown-divider"></li>
              <li><a href="verbytsya.html" class="${activeClass("verbytsya.html")}">«Вербниця»</a></li>
              <li><a href="sonyachnyy-hodynnyk.html" class="${activeClass("sonyachnyy-hodynnyk.html")}">«Сонячний годинник»</a></li>
              <li><a href="dovira.html" class="${activeClass("dovira.html")}">«Довіра»</a></li>
              <li><a href="svitankove-suholossya.html" class="${activeClass("svitankove-suholossya.html")}">«Світанкове суголосся»</a></li>
              <li><a href="neopublikovane.html" class="${activeClass("neopublikovane.html")}">З неопублікованого</a></li>
              <li><a href="publicystyka.html" class="${activeClass("publicystyka.html")}">Публіцистика та критика</a></li>
              <li class="dropdown-divider"></li>
              <li><a href="pisni.html" class="${activeClass("pisni.html")}">Пісні та аудіо</a></li>
              <li><a href="bibliohrafiya.html" class="${activeClass("bibliohrafiya.html")}">Видання та бібліографія</a></li>
            </ul>
          </li>
          <li class="nav-item has-dropdown">
            <a href="arkhiv.html" class="nav-link ${isArkhivActive ? "active" : ""}">
              Архів <span class="nav-arrow">▼</span>
            </a>
            <ul class="dropdown">
              <li><a href="arkhiv.html" class="${activeClass("arkhiv.html")}">Огляд архіву</a></li>
              <li class="dropdown-divider"></li>
              <li><a href="foto.html" class="${activeClass("foto.html")}">Фото</a></li>
              <li><a href="video.html" class="${activeClass("video.html")}">Відео</a></li>
              <li><a href="spohady.html" class="${activeClass("spohady.html")}">Спогади</a></li>
              <li><a href="presa.html" class="${activeClass("presa.html")}">Преса та публікації</a></li>
            </ul>
          </li>
          <li class="nav-item">
            <a href="premiya.html" class="nav-link ${activeClass("premiya.html")}">Премія</a>
          </li>
          <li class="nav-item">
            <a href="podiyi.html" class="nav-link ${activeClass("podiyi.html")}">Події та літопис</a>
          </li>
          <li class="nav-item">
            <a href="kontakty.html" class="nav-link ${activeClass("kontakty.html")}">Контакти</a>
          </li>
        </ul>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer>
      <div class="container">
        <p>© Меморіальний сайт-архів Михайла Дубова (1958–1991) • <a href="kontakty.html">Зворотний зв’язок та контакти</a></p>
      </div>
    </footer>
  `;

  const headerPlaceholder = document.getElementById("site-header");
  const footerPlaceholder = document.getElementById("site-footer");

  if (headerPlaceholder) headerPlaceholder.innerHTML = headerHTML;
  if (footerPlaceholder) footerPlaceholder.innerHTML = footerHTML;

  // Логіка мобільного меню
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // Розкриття підменю на мобільних екранах при натисканні
  document.querySelectorAll(".has-dropdown > .nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth <= 1080) {
        const parent = link.parentElement;
        if (!parent.classList.contains("open")) {
          e.preventDefault();
          document.querySelectorAll(".has-dropdown.open").forEach((item) => {
            if (item !== parent) item.classList.remove("open");
          });
          parent.classList.add("open");
        }
      }
    });
  });

  // Кнопка повернення вгору
  if (!document.getElementById("scrollTopBtn")) {
    const scrollTopBtn = document.createElement("button");
    scrollTopBtn.id = "scrollTopBtn";
    scrollTopBtn.type = "button";
    scrollTopBtn.className = "scroll-top-btn";
    scrollTopBtn.setAttribute("aria-label", "Повернутися вгору");
    scrollTopBtn.setAttribute("title", "Наверх");
    scrollTopBtn.innerHTML = "↑";
    document.body.appendChild(scrollTopBtn);

    window.addEventListener("scroll", () => {
      if (window.scrollY > 320) {
        scrollTopBtn.classList.add("is-visible");
      } else {
        scrollTopBtn.classList.remove("is-visible");
      }
    }, { passive: true });

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});