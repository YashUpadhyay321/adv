/* ==========================================================================
   CONTACT — enquiry form validation and submission.

   The form never claims success unless a configured provider confirms
   delivery. With provider "none" (the default) the visitor is told plainly
   that the form is not yet connected. See SITE_CONFIG.form and README.md.
   ========================================================================== */

(function () {
  "use strict";

  var Site = window.Site;
  var forms = document.querySelectorAll("[data-enquiry-form]");
  if (!forms.length || !Site) return;

  var cfg = (Site.cfg && Site.cfg.form) || {};
  var contact = (Site.cfg && Site.cfg.contact) || {};
  var loadedAt = Date.now();

  var RULES = {
    name: function (v) {
      if (!v) return "Please enter your full name.";
      if (v.length < 2) return "Please enter at least 2 characters.";
      return "";
    },
    email: function (v) {
      if (!v) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please enter a valid email address, e.g. name@example.com.";
      return "";
    },
    phone: function (v) {
      if (!v) return "";
      if (!/^[+()\d\s-]{7,20}$/.test(v)) return "Please enter a valid phone number (digits, spaces, + and - only).";
      return "";
    },
    subject: function (v) {
      if (!v) return "Please add a short subject.";
      return "";
    },
    area: function () {
      return "";
    },
    message: function (v) {
      if (!v) return "Please describe your concern briefly.";
      if (v.length < 20) return "Please add a little more detail (at least 20 characters).";
      if (v.length > 2000) return "Please keep your message under 2,000 characters.";
      return "";
    },
    consent: function (v, el) {
      return el.checked ? "" : "Please confirm you have read the privacy notice.";
    },
  };

  function statusHTML(type, title, body) {
    var iconName = type === "success" ? "check" : type === "error" ? "alert" : "info";
    return Site.icon(iconName) + "<div><strong>" + title + "</strong><p>" + body + "</p></div>";
  }

  function emailLink() {
    var e = contact.email;
    if (e && !Site.isPlaceholder(e)) {
      return ' You can also write directly to <a class="link-inline" href="mailto:' + Site.esc(e) + '">' + Site.esc(e) + "</a>.";
    }
    return "";
  }

  Array.prototype.forEach.call(forms, function (form) {
    form.setAttribute("novalidate", "");
    var status = form.querySelector("[data-form-status]");
    var submit = form.querySelector('[type="submit"]');
    var submitLabel = submit ? submit.querySelector("[data-label]") : null;
    var attempted = false;

    function fieldOf(el) {
      return el.closest(".field");
    }

    function validate(el) {
      var rule = RULES[el.name];
      if (!rule) return true;
      var value = el.type === "checkbox" ? el.checked : el.value.trim();
      var message = rule(value, el);
      var field = fieldOf(el);
      var error = field && field.querySelector(".field__error");
      if (field) field.classList.toggle("has-error", !!message);
      el.setAttribute("aria-invalid", message ? "true" : "false");
      if (error) error.textContent = message;
      return !message;
    }

    var inputs = Array.prototype.filter.call(form.elements, function (el) {
      return RULES[el.name];
    });

    inputs.forEach(function (el) {
      var evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, function () {
        if (attempted || el.getAttribute("aria-invalid") === "true") validate(el);
      });
      el.addEventListener("blur", function () {
        if (el.value && el.type !== "checkbox") validate(el);
      });
    });

    /* Character counter */
    var message = form.querySelector('[name="message"]');
    var counter = form.querySelector("[data-char-count]");
    if (message && counter) {
      message.addEventListener("input", function () {
        counter.textContent = message.value.length + " / 2000";
      });
    }

    function showStatus(type, title, body) {
      if (!status) return;
      status.className = "form-status form-status--" + type;
      status.innerHTML = statusHTML(type, title, body);
      status.hidden = false;
      status.setAttribute("tabindex", "-1");
      status.focus({ preventScroll: true });
      status.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function setBusy(busy) {
      if (!submit) return;
      submit.disabled = busy;
      submit.setAttribute("aria-busy", String(busy));
      if (submitLabel) submitLabel.textContent = busy ? "Sending…" : submitLabel.getAttribute("data-label");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      attempted = true;
      if (status) status.hidden = true;

      var firstInvalid = null;
      inputs.forEach(function (el) {
        if (!validate(el) && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      /* Spam checks: honeypot + minimum time on page */
      var honeypot = form.querySelector('[name="company"]');
      if (honeypot && honeypot.value) return;
      if (Date.now() - loadedAt < (cfg.minFillTimeMs || 3000)) {
        showStatus("error", "Please try again", "That was quicker than expected. Please review your details and submit again.");
        return;
      }

      var provider = cfg.provider || "none";

      if (provider === "none") {
        showStatus(
          "info",
          "Your message has not been sent",
          "This enquiry form is not yet connected to a delivery service, so nothing was submitted. Please use the contact details on this page instead." + emailLink()
        );
        return;
      }

      var request;
      var data = new FormData(form);

      if (provider === "netlify") {
        request = fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data).toString(),
        }).then(function (res) {
          if (!res.ok) throw new Error("Status " + res.status);
        });
      } else if (provider === "formsubmit" && cfg.formsubmitEmail) {
        var payload = {};
        data.forEach(function (v, k) {
          if (k !== "form-name" && k !== "company") payload[k] = v;
        });
        payload._subject = "New website enquiry: " + (payload.subject || "");
        payload._template = "table";
        payload._honey = honeypot ? honeypot.value : "";
        request = fetch("https://formsubmit.co/ajax/" + encodeURIComponent(cfg.formsubmitEmail), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        })
          .then(function (res) {
            return res.json();
          })
          .then(function (json) {
            if (!json || String(json.success) !== "true") throw new Error((json && json.message) || "Not delivered");
          });
      } else {
        showStatus("error", "Form not configured", "The enquiry form provider is not set up correctly. Please use the contact details on this page." + emailLink());
        return;
      }

      setBusy(true);
      request
        .then(function () {
          form.reset();
          attempted = false;
          if (counter) counter.textContent = "0 / 2000";
          showStatus("success", "Thank you — your enquiry has been received", "You should receive a response by email. Please do not send confidential documents until a formal engagement is agreed.");
        })
        .catch(function () {
          showStatus("error", "Your message could not be sent", "Something went wrong while sending your enquiry. Please try again shortly or use the contact details on this page." + emailLink());
        })
        .then(function () {
          setBusy(false);
        });
    });
  });
})();
