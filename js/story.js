(function () {
  var story = document.querySelector("[data-story]");
  if (!story) return;
  var list = story.querySelector(".sq-story__steps");
  var steps = [].slice.call(story.querySelectorAll(".sq-story__step"));
  var shots = [].slice.call(story.querySelectorAll(".sq-story__stage img"));
  var count = story.querySelector(".sq-story__count b");
  var role = story.querySelector(".sq-story__role");
  var bar = story.querySelector(".sq-story__bar");
  var total = steps.length;
  var current = -1;
  var segs = [];
  for (var k = 0; k < total; k++) segs.push(bar.appendChild(document.createElement("span")));
  var pinned = window.matchMedia("(min-width: 1081px) and (min-height: 621px)");

  function show(i) {
    if (i === current) return;
    current = i;
    steps.forEach(function (s, n) { s.classList.toggle("is-active", n === i); s.classList.toggle("is-done", n < i); var go = s.querySelector(".sq-story__go"); if (n === i) go.setAttribute("aria-current", "step"); else go.removeAttribute("aria-current"); });
    shots.forEach(function (img, n) {
      var on = n === i;
      if (on && !img.classList.contains("is-active")) {
        img.classList.remove("is-zoomed");
        img.classList.add("is-wide");
        img.classList.add("is-active");
        void img.offsetWidth;
        img.classList.add("is-zoomed");
        img.classList.remove("is-wide");
      } else if (!on) {
        img.classList.remove("is-active");
      }
    });
    segs.forEach(function (s, n) { s.classList.toggle("is-done", n <= i); });
    count.textContent = (i < 9 ? "0" : "") + (i + 1);
    role.textContent = steps[i].querySelector(".sq-story__who").textContent;
  }

  var pin = story.querySelector(".sq-story__pin");
  function run() { return story.offsetHeight - pin.offsetHeight; }
  function progress() {
    var start = parseFloat(getComputedStyle(pin).top) || 0;
    var r = run();
    return r > 0 ? Math.min(1, Math.max(0, (start - story.getBoundingClientRect().top) / r)) : 0;
  }

  function update() {
    if (!pinned.matches) return;
    var p = progress();
    list.style.setProperty("--p", p.toFixed(4));
    if (lock === null) show(Math.min(total - 1, Math.floor(p * total)));
  }

  var lock = null;
  var lockTimer;
  function unlock() { lock = null; clearTimeout(lockTimer); update(); }
  window.addEventListener("scrollend", unlock);

  steps.forEach(function (s, n) {
    s.querySelector(".sq-story__go").addEventListener("click", function () {
      if (!pinned.matches) return;
      var start = parseFloat(getComputedStyle(pin).top) || 0;
      var top = story.getBoundingClientRect().top + window.pageYOffset - start;
      lock = n;
      show(n);
      clearTimeout(lockTimer);
      lockTimer = setTimeout(unlock, 1200);
      window.scrollTo({ top: top + run() * ((n + 0.5) / total), behavior: "smooth" });
    });
  });

  function setTabs() {
    steps.forEach(function (s) {
      var go = s.querySelector(".sq-story__go");
      go.tabIndex = pinned.matches ? 0 : -1;
      go.disabled = !pinned.matches;
      if (pinned.matches) go.removeAttribute("role"); else go.setAttribute("role", "none");
    });
  }
  if (pinned.addEventListener) pinned.addEventListener("change", function () { setTabs(); update(); });
  setTabs();

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  current = 0;
  shots[0].classList.add("is-zoomed");
  steps[0].querySelector(".sq-story__go").setAttribute("aria-current", "step");
  segs[0].classList.add("is-done");
  update();
})();
