/* ===== Epic Toys — review page logic ==================================
   You don't need to edit this file. All your settings live in config.js.
   ===================================================================== */

(function () {
  "use strict";

  const $  = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const steps = {};
  $$(".step").forEach((el) => (steps[el.dataset.step] = el));

  const starEls   = $$(".star");
  const ratingWord = $("#ratingWord");
  const WORDS = { 1: "Oh no", 2: "Not great", 3: "It was okay", 4: "Pretty good!", 5: "Loved it!" };

  let currentRating = 0;

  /* ---- footer / links from config ---------------------------------- */
  const ig = $("#igLink");
  if (ig && CONFIG.INSTAGRAM_URL) ig.href = CONFIG.INSTAGRAM_URL;
  const openAgain = $("#openGoogleAgain");
  if (openAgain) openAgain.href = CONFIG.GOOGLE_REVIEW_URL;

  /* ---- helpers ----------------------------------------------------- */
  function show(stepName) {
    Object.values(steps).forEach((el) => el.classList.add("is-hidden"));
    if (steps[stepName]) steps[stepName].classList.remove("is-hidden");
  }

  function paintStars(n) {
    starEls.forEach((s) => {
      const v = Number(s.dataset.value);
      s.classList.toggle("is-on", v <= n);
      s.setAttribute("aria-checked", v === n ? "true" : "false");
    });
    ratingWord.textContent = WORDS[n] || "\u00A0";
  }

  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("is-hidden");
    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => t.classList.remove("show"), 3200);
  }

  /* ---- logging ----------------------------------------------------- */
  /* Sends every submission to wherever config.js points. Never blocks
     the customer's flow — if logging fails, they still finish smoothly. */
  function logSubmission(data) {
    const payload = Object.assign(
      {
        business: CONFIG.BUSINESS_NAME,
        page: "review-funnel",
        submitted_at: new Date().toISOString(),
      },
      data
    );

    try {
      if (CONFIG.CUSTOM_WEBHOOK_URL) {
        // Option B — your own webhook (n8n / Apps Script / Sheets)
        fetch(CONFIG.CUSTOM_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).catch((e) => console.warn("Webhook log failed:", e));
      } else if (
        CONFIG.WEB3FORMS_ACCESS_KEY &&
        CONFIG.WEB3FORMS_ACCESS_KEY.indexOf("PASTE") === -1
      ) {
        // Option A — Web3Forms email + dashboard
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(
            Object.assign({ access_key: CONFIG.WEB3FORMS_ACCESS_KEY }, payload)
          ),
        }).catch((e) => console.warn("Web3Forms log failed:", e));
      } else {
        console.warn(
          "No logging configured yet — add your Web3Forms key or webhook in config.js."
        );
      }
    } catch (e) {
      console.warn("Logging error:", e);
    }
  }

  /* ---- clipboard --------------------------------------------------- */
  function copyText(text) {
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(fallbackCopy.bind(null, text));
      } else {
        fallbackCopy(text);
      }
    } catch (e) {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {
      /* clipboard not available — customer can still type it */
    }
  }

  /* ---- star selection ---------------------------------------------- */
  starEls.forEach((star) => {
    star.addEventListener("click", () => {
      currentRating = Number(star.dataset.value);
      paintStars(currentRating);
      star.classList.remove("is-pop");
      void star.offsetWidth; // restart animation
      star.classList.add("is-pop");
      route(currentRating);
    });
  });

  function route(rating) {
    const goesToGoogle = !CONFIG.GATE_REVIEWS || rating >= CONFIG.GOOGLE_THRESHOLD;
    // brief delay so the star "pop" is visible before the screen changes
    setTimeout(() => {
      show(goesToGoogle ? "positive" : "negative");
      const focusEl = goesToGoogle ? $("#goodComment") : $("#badComment");
      if (focusEl) focusEl.focus();
    }, 340);
  }

  /* ---- positive -> Google ------------------------------------------ */
  $("#toGoogleBtn").addEventListener("click", () => {
    const text = ($("#goodComment").value || "").trim();

    logSubmission({
      rating: currentRating,
      outcome: "sent_to_google",
      comment: text,
    });

    // Google does NOT let us pre-fill stars or text via a link (their limit),
    // so we copy the customer's words for a one-tap paste instead.
    copyText(text);

    // open Google review box in a new tab (fallback button also provided)
    window.open(CONFIG.GOOGLE_REVIEW_URL, "_blank", "noopener");

    if (text) toast("Review copied — paste it on Google \u2605");
    show("done-google");
  });

  /* ---- negative -> private feedback -------------------------------- */
  $("#sendFeedbackBtn").addEventListener("click", () => {
    const text = ($("#badComment").value || "").trim();
    const err = $("#badErr");

    if (text.length < 3) {
      err.classList.remove("is-hidden");
      $("#badComment").focus();
      return;
    }
    err.classList.add("is-hidden");

    logSubmission({
      rating: currentRating,
      outcome: "private_feedback",
      comment: text,
      name: ($("#fbName").value || "").trim(),
      phone: ($("#fbPhone").value || "").trim(),
    });

    show("done-private");
  });
})();
