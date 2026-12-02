/* ==========================================================================
   Celestial Zodiac — Shared Script
   Pure vanilla JavaScript. No external requests, cookies, or web storage.
   Page-specific features initialize only when their target elements exist.
   ========================================================================== */

(() => {
  "use strict";

  const ZODIAC_SIGNS = [
    {
      name: "Capricorn",
      symbol: "♑",
      dateRange: "December 22 – January 19",
      start: 1222,
      end: 1231,
      description:
        "Thoughtful and steady, Capricorn imagery celebrates quiet determination, long-range vision, and patient craftsmanship."
    },
    {
      name: "Capricorn",
      symbol: "♑",
      dateRange: "December 22 – January 19",
      start: 101,
      end: 119,
      description:
        "Thoughtful and steady, Capricorn imagery celebrates quiet determination, long-range vision, and patient craftsmanship."
    },
    {
      name: "Aquarius",
      symbol: "♒",
      dateRange: "January 20 – February 18",
      start: 120,
      end: 218,
      description:
        "Curious and inventive, Aquarius themes invite fresh perspectives, independent thinking, and a spirit of community."
    },
    {
      name: "Pisces",
      symbol: "♓",
      dateRange: "February 19 – March 20",
      start: 219,
      end: 320,
      description:
        "Imaginative and empathetic, Pisces motifs reflect daydreaming, creative flow, and gentle intuition."
    },
    {
      name: "Aries",
      symbol: "♈",
      dateRange: "March 21 – April 19",
      start: 321,
      end: 419,
      description:
        "Energetic and bold, Aries symbolism marks fresh beginnings, enthusiasm, and a spark for new adventures."
    },
    {
      name: "Taurus",
      symbol: "♉",
      dateRange: "April 20 – May 20",
      start: 420,
      end: 520,
      description:
        "Grounded and appreciative of comfort, Taurus themes highlight patience, sensory beauty, and steady warmth."
    },
    {
      name: "Gemini",
      symbol: "♊",
      dateRange: "May 21 – June 20",
      start: 521,
      end: 620,
      description:
        "Lively and inquisitive, Gemini stories celebrate conversation, quick wit, and exploring many ideas at once."
    },
    {
      name: "Cancer",
      symbol: "♋",
      dateRange: "June 21 – July 22",
      start: 621,
      end: 722,
      description:
        "Nurturing and reflective, Cancer symbolism evokes cozy sanctuaries, memory, and care for those close to you."
    },
    {
      name: "Leo",
      symbol: "♌",
      dateRange: "July 23 – August 22",
      start: 723,
      end: 822,
      description:
        "Radiant and expressive, Leo motifs shine with generosity, creative flair, and warm-hearted confidence."
    },
    {
      name: "Virgo",
      symbol: "♍",
      dateRange: "August 23 – September 22",
      start: 823,
      end: 922,
      description:
        "Observant and practical, Virgo themes appreciate thoughtful details, helpfulness, and calm clarity."
    },
    {
      name: "Libra",
      symbol: "♎",
      dateRange: "September 23 – October 22",
      start: 923,
      end: 1022,
      description:
        "Harmonious and diplomatic, Libra imagery focuses on balance, artistry, and gracious connection."
    },
    {
      name: "Scorpio",
      symbol: "♏",
      dateRange: "October 23 – November 21",
      start: 1023,
      end: 1121,
      description:
        "Deeply focused and perceptive, Scorpio folklore explores transformation, mystery, and quiet resilience."
    },
    {
      name: "Sagittarius",
      symbol: "♐",
      dateRange: "November 22 – December 21",
      start: 1122,
      end: 1221,
      description:
        "Optimistic and adventurous, Sagittarius lore points toward wide horizons, storytelling, and lifelong learning."
    }
  ];

  const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  /**
   * Determine Western tropical sun sign from month (1-12) and day (1-31).
   * Calculation is year-independent so leap-day (Feb 29) and all boundary dates
   * resolve consistently without timezone or day-of-year drift.
   */
  function getZodiacSign(month, day) {
    if (!Number.isInteger(month) || !Number.isInteger(day)) {
      return null;
    }
    if (month < 1 || month > 12) {
      return null;
    }
    const maxDays = DAYS_IN_MONTH[month - 1];
    if (day < 1 || day > maxDays) {
      return null;
    }

    const monthDay = month * 100 + day;
    return ZODIAC_SIGNS.find((sign) => monthDay >= sign.start && monthDay <= sign.end) || null;
  }

  function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  function parseDateInput(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    if (!match) {
      return null;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (month < 1 || month > 12 || day < 1 || day > DAYS_IN_MONTH[month - 1]) {
      return null;
    }

    if (month === 2 && day === 29 && !isLeapYear(year)) {
      return null;
    }

    return { year, month, day };
  }

  function initNavigation() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-primary-nav]");
    if (!toggle || !nav) {
      return;
    }

    function setOpen(isOpen) {
      nav.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    }

    toggle.addEventListener("click", () => {
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initZodiacCalculator() {
    const form = document.querySelector("[data-zodiac-form]");
    if (!form) {
      return;
    }

    const dateInput = form.querySelector("#birth-date");
    const dateError = form.querySelector("#birth-date-error");
    const statusRegion = document.querySelector("#zodiac-status");
    const resultPanel = document.querySelector("#zodiac-result");
    const resultSymbol = document.querySelector("#result-symbol");
    const resultSignName = document.querySelector("#result-sign-name");
    const resultDateRange = document.querySelector("#result-date-range");
    const resultDescription = document.querySelector("#result-description");

    if (
      !dateInput ||
      !dateError ||
      !statusRegion ||
      !resultPanel ||
      !resultSymbol ||
      !resultSignName ||
      !resultDateRange ||
      !resultDescription
    ) {
      return;
    }

    function showError(message) {
      dateInput.setAttribute("aria-invalid", "true");
      dateError.textContent = message;
      statusRegion.className = "status-banner status-error";
      statusRegion.textContent = message;
      resultPanel.hidden = true;
    }

    function clearError() {
      dateInput.removeAttribute("aria-invalid");
      dateError.textContent = "";
      statusRegion.className = "status-banner";
      statusRegion.textContent = "";
    }

    dateInput.addEventListener("input", () => {
      if (dateInput.hasAttribute("aria-invalid")) {
        clearError();
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (dateInput.validity && dateInput.validity.badInput) {
        showError("Please enter a complete, valid calendar date.");
        dateInput.focus();
        return;
      }

      const rawValue = dateInput.value.trim();
      if (!rawValue) {
        showError("Please select your date of birth to find your sun sign.");
        dateInput.focus();
        return;
      }

      const parsed = parseDateInput(rawValue);
      if (!parsed) {
        showError("That date does not appear to be a valid calendar day. Please check the month and day.");
        dateInput.focus();
        return;
      }

      const sign = getZodiacSign(parsed.month, parsed.day);
      if (!sign) {
        showError("Unable to determine a sign for that date. Please try another date.");
        dateInput.focus();
        return;
      }

      clearError();
      resultSymbol.textContent = sign.symbol;
      resultSignName.textContent = sign.name;
      resultDateRange.textContent = sign.dateRange;
      resultDescription.textContent = sign.description;
      resultPanel.hidden = false;

      statusRegion.className = "status-banner status-success";
      statusRegion.textContent = `Sun sign calculated: ${sign.name} (${sign.dateRange}). For entertainment only.`;
    });
  }

  function initContactDemoForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) {
      return;
    }

    const nameInput = form.querySelector("#contact-name");
    const emailInput = form.querySelector("#contact-email");
    const messageInput = form.querySelector("#contact-message");

    const nameError = form.querySelector("#contact-name-error");
    const emailError = form.querySelector("#contact-email-error");
    const messageError = form.querySelector("#contact-message-error");
    const feedback = document.querySelector("#contact-feedback");

    if (
      !nameInput ||
      !emailInput ||
      !messageInput ||
      !nameError ||
      !emailError ||
      !messageError ||
      !feedback
    ) {
      return;
    }

    const fields = [
      {
        input: nameInput,
        errorEl: nameError,
        validate: (val) => (val ? "" : "Please enter your name.")
      },
      {
        input: emailInput,
        errorEl: emailError,
        validate: (val) => {
          if (!val) {
            return "Please enter an email address.";
          }
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailPattern.test(val) ? "" : "Please enter a valid email address (for example, name@example.com).";
        }
      },
      {
        input: messageInput,
        errorEl: messageError,
        validate: (val) => (val ? "" : "Please enter a short message.")
      }
    ];

    function setFieldError(field, message) {
      if (message) {
        field.input.setAttribute("aria-invalid", "true");
        field.errorEl.textContent = message;
      } else {
        field.input.removeAttribute("aria-invalid");
        field.errorEl.textContent = "";
      }
    }

    fields.forEach((field) => {
      field.input.addEventListener("input", () => {
        if (field.input.hasAttribute("aria-invalid")) {
          const message = field.validate(field.input.value.trim());
          setFieldError(field, message);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalidField = null;
      let errorCount = 0;

      fields.forEach((field) => {
        const message = field.validate(field.input.value.trim());
        setFieldError(field, message);
        if (message) {
          errorCount += 1;
          if (!firstInvalidField) {
            firstInvalidField = field.input;
          }
        }
      });

      if (firstInvalidField) {
        feedback.className = "status-banner status-error";
        feedback.textContent = `Please correct ${errorCount} highlighted ${errorCount === 1 ? "field" : "fields"} before submitting the demo form.`;
        firstInvalidField.focus();
        return;
      }

      form.reset();
      fields.forEach((field) => setFieldError(field, ""));

      feedback.className = "status-banner status-success";
      feedback.textContent =
        "Demo message validated locally. No data was transmitted or stored, and the form fields have been cleared.";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initZodiacCalculator();
    initContactDemoForm();
  });
})();
