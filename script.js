const root = document.documentElement;
    const languageButton = document.querySelector(".language-button");
    const themeButton = document.querySelector(".theme-button");
    const themeLabel = document.querySelector(".theme-label");
    const menuButton = document.querySelector(".menu-button");
    const nav = document.querySelector(".primary-nav");

    function readPreference(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    }

    function savePreference(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        // The controls still work for this page view when storage is unavailable.
      }
    }

    function setLanguage(language) {
      const english = language === "en";
      root.lang = language;
      document.title = english
        ? document.querySelector("title").dataset.en
        : "Sergio Baltierra — Sitio académico";
      const description = document.querySelector('meta[name="description"]');
      description.content = english
        ? description.dataset.enContent
        : "Sitio académico de Sergio Antonio Baltierra Valenzuela: investigación, proyectos, publicaciones y docencia.";
      document.querySelectorAll("[data-en]").forEach((item) => {
        if (!item.hasAttribute("data-es")) item.dataset.es = item.textContent;
        item.textContent = english ? item.dataset.en : item.dataset.es;
      });
      document.querySelectorAll("[data-en-aria-label]").forEach((item) => {
        if (!item.hasAttribute("data-es-aria-label")) item.dataset.esAriaLabel = item.getAttribute("aria-label");
        item.setAttribute("aria-label", english ? item.dataset.enAriaLabel : item.dataset.esAriaLabel);
      });
      languageButton.textContent = english ? "ES" : "EN";
      languageButton.setAttribute("aria-pressed", String(english));
      languageButton.setAttribute("aria-label", english ? "Cambiar idioma a español" : "Switch language to English");
      themeLabel.textContent = english
        ? (root.dataset.theme === "dark" ? "Light" : "Dark")
        : (root.dataset.theme === "dark" ? "Claro" : "Oscuro");
      themeButton.setAttribute("aria-label", english
        ? (root.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode")
        : (root.dataset.theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"));
      savePreference("academic-profile-language", language);
    }

    function setTheme(theme) {
      const dark = theme === "dark";
      root.dataset.theme = theme;
      themeButton.setAttribute("aria-pressed", String(dark));
      themeButton.querySelector(".control-icon").textContent = dark ? "☼" : "◐";
      themeLabel.textContent = root.lang === "en"
        ? (dark ? "Light" : "Dark")
        : (dark ? "Claro" : "Oscuro");
      themeButton.setAttribute("aria-label", root.lang === "en"
        ? (dark ? "Switch to light mode" : "Switch to dark mode")
        : (dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"));
      document.querySelector('meta[name="theme-color"]').content = dark ? "#191c1a" : "#fbfbf8";
      savePreference("academic-profile-theme", theme);
    }

    languageButton.addEventListener("click", () => {
      setLanguage(root.lang === "en" ? "es" : "en");
    });
    themeButton.addEventListener("click", () => {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
    document.querySelectorAll(".filter-button").forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        document.querySelectorAll(".filter-button").forEach((item) => {
          item.setAttribute("aria-pressed", String(item === button));
        });
        document.querySelectorAll(".publication").forEach((item) => {
          item.hidden = filter !== "all" && item.dataset.type !== filter;
        });
      });
    });

    setTheme(readPreference("academic-profile-theme") || "light");
    setLanguage(readPreference("academic-profile-language") || "es");
    document.querySelector("#current-year").textContent = new Date().getFullYear();
