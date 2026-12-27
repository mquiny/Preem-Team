/* ==========================================================================
   Preem Team — member sign-in on the public site.

   Asks the members service (members.preem.team) who is signed in. When
   someone is, shows the Member bar above the page. The sign-in itself happens
   on that service; this site never sees a Discord password or token.
   ========================================================================== */
(function () {
  var host = window.location.hostname;
  var service = null;
  if (host === "preem.team" || host === "www.preem.team") service = "https://members.preem.team";
  else if ((host === "127.0.0.1" || host === "localhost") && window.location.port === "8001") service = "http://" + host + ":8791";
  var button = document.querySelector(".pt-header-login");
  if (!service) {
    // Elsewhere, such as inside the Admin Panel, there is nothing to sign in to.
    if (button) button.hidden = true;
    return;
  }
  var panel = service.indexOf("https:") === 0 ? "https://admin.preem.team" : "http://" + host + ":8790";

  var PROBLEMS = {
    notmember: "Join the Preem Discord server first, then sign in again.",
    norole: "Your Discord account can't sign in here yet.",
    blocked: "Your account can't sign in here. Ask the team on Discord.",
    expired: "That sign-in took too long. Please try again.",
    discord: "Discord didn't answer. Please try again."
  };

  var me = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function signOut() {
    fetch(service + "/api/logout", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }).then(function () {
      me = { signedIn: false };
      draw();
    });
  }

  function bar(tag, message, button) {
    var node = el("div", "pt-member-bar");
    node.setAttribute("data-pt-member-bar", "");
    node.appendChild(el("em", "pt-member-tag", tag));
    node.appendChild(el("span", "", message));
    if (button) node.appendChild(button);
    return node;
  }

  // Login, then "Sign out" for a member or "Admin" (the Admin Panel) for staff.
  function drawButton() {
    if (!button) return;
    var signedIn = Boolean(me && me.signedIn);
    var words = !signedIn ? "Site login" : me.staff ? "Admin Panel" : "Sign out";
    button.href = signedIn && me.staff ? panel + "/auth/login" : service + "/auth/login";
    button.title = !signedIn ? "Sign in with Discord"
      : me.staff ? "Open the Admin Panel" : "Signed in as " + me.name;
    button.querySelector(".pt-login-label").textContent = words;
    button.setAttribute("aria-label", words);
    button.classList.toggle("is-staff", Boolean(signedIn && me.staff));
  }
  if (button) {
    button.addEventListener("click", function (e) {
      if (!me || !me.signedIn || me.staff) return;
      e.preventDefault();
      signOut();
    });
  }

  function draw() {
    drawButton();

    document.querySelectorAll("[data-pt-member-bar]").forEach(function (old) { old.remove(); });
    var article = document.querySelector(".md-content__inner");
    if (!article || !me) return;

    var note = article.querySelector("[data-pt-member-note]");
    if (note) note.hidden = Boolean(me.signedIn);

    if (me.signedIn) {
      var out = el("button", "pt-member-btn", "Sign out");
      out.type = "button";
      out.addEventListener("click", signOut);
      article.prepend(me.staff
        ? bar("STAFF", me.name + ", you're signed in as staff. Admin at the top opens the Admin Panel.", out)
        : bar("MEMBER", me.name + ", you can submit Presets and Builds on the Community page.", out));
      if (window.ptMemberSubmit) window.ptMemberSubmit(service, article);
      return;
    }
    var problem = PROBLEMS[new URLSearchParams(window.location.search).get("signin")];
    if (problem) article.prepend(bar("SIGN IN", problem));
  }

  // Anything a member has hidden or removed goes at once, without waiting for
  // the website to be rebuilt.
  function applyWithdrawn() {
    var search = document.querySelector("[data-pt-mods-search]");
    if (!document.querySelector("[data-pt-member-note]") || !search) return;
    fetch(service + "/api/withdrawn")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        (data.ids || []).forEach(function (id) {
          var card = document.querySelector('.pt-mod-card[data-pt-feature-open="' + String(id).replace(/[^a-z0-9-]/g, "") + '"]');
          if (!card) return;
          var popup = document.getElementById(id);
          if (popup) popup.remove();
          card.remove();
        });
        document.querySelectorAll("[data-pt-mods] .pt-mod-group").forEach(function (group) {
          if (!group.querySelector(".pt-mod-card")) group.remove();
        });
        var page = search.closest("[data-pt-mods]");
        if (!page.querySelector(".pt-mod-card")) {
          page.replaceWith(el("p", "pt-mods-empty", "Nothing has been shared yet. Be the first!"));
          return;
        }
        // Has the counts redone.
        search.dispatchEvent(new Event("input", { bubbles: true }));
      })
      .catch(function () {});
  }
  window.ptApplyWithdrawn = applyWithdrawn;

  function load() {
    draw();
    applyWithdrawn();
    if (me) return;
    fetch(service + "/api/me", { credentials: "include" })
      .then(function (res) { return res.json(); })
      .then(function (data) { me = data; draw(); })
      // The service being off must never break the page.
      .catch(function () {});
  }

  if (typeof window.document$ !== "undefined" && window.document$.subscribe) {
    window.document$.subscribe(load);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();
