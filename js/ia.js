(function () {
  var map = document.querySelector("[data-ia]");
  if (!map) return;
  var buttons = map.querySelectorAll(".sq-ia__roles button");
  var nodes = map.querySelectorAll(".sq-ia__node");
  var tabs = map.querySelectorAll(".sq-ia__tab");
  var tabCount = map.querySelector("[data-ia-tabs]");
  var desc = map.querySelector("[data-ia-desc]");
  var names = {
    osuper: "Customer super admin",
    oadmin: "Customer admin",
    team: "A team member",
    ssuper: "ServerIQ super admin",
    sadmin: "ServerIQ admin",
    support: "ServerIQ support"
  };
  var rest = {
    osuper: ", including billing and everything else in their organisation.",
    oadmin: ", the same as customer super admin without billing.",
    team: ": their organisation’s servers, contacts and support.",
    ssuper: ", including the incident queue and every organisation.",
    sadmin: ", the same as ServerIQ super admin without pricing.",
    support: ", including incidents and servers across every organisation, but not billing or members."
  };

  function set(role) {
    var on = 0;
    nodes.forEach(function (n) {
      var ok = n.getAttribute("data-roles").split(" ").indexOf(role) > -1;
      n.classList.toggle("is-off", !ok);
      if (ok) on++;
    });
    var tabsOn = 0;
    tabs.forEach(function (n) {
      var ok = n.getAttribute("data-roles").split(" ").indexOf(role) > -1;
      n.classList.toggle("is-off", !ok);
      if (ok) tabsOn++;
    });
    if (tabCount) tabCount.textContent = tabsOn + " of " + tabs.length + " tabs";
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-role") === role)); });
    desc.textContent = names[role] + " sees " + on + " of " + nodes.length + " pages" + rest[role];
    map.setAttribute("data-role", role);
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { set(b.getAttribute("data-role")); });
  });
  set("osuper");
})();
(function () {
  var btn = document.querySelector(".sq-libtoggle");
  var lib = document.getElementById("sq-lib");
  if (!btn || !lib) return;
  btn.hidden = false;
  lib.hidden = true;
  btn.addEventListener("click", function () {
    var open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Hide component library" : "View component library";
    lib.hidden = !open;
  });
})();
(function () {
  var list = document.querySelector(".sq-nav .cs-nav__list");
  if (!list) return;
  function fade() {
    var more = list.scrollWidth - list.clientWidth - list.scrollLeft > 2;
    list.classList.toggle("is-more", more);
  }
  list.addEventListener("scroll", fade, { passive: true });
  window.addEventListener("resize", fade);
  fade();
})();
