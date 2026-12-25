/* Builds the page from content.js. You normally do not need to edit this file. */
(function () {
  var S = window.SITE;
  if (!S) { document.body.textContent = "content.js did not load."; return; }

  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function bold(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function accent(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<em>$1</em>"); }
  function h2(n, sec) {
    return '<div class="h2row"><span class="n">' + n + '</span><h2>' + esc(sec.title) + '</h2><span class="c">' + esc(sec.comment) + '</span></div>';
  }

  document.title = S.pageTitle || S.name;
  var meta = document.querySelector('meta[name="description"]');
  if (meta && S.description) meta.setAttribute("content", S.description);

  var h = S.hero, p = S.profile, ex = S.experience;
  var out = [];

  /* Top bar */
  out.push(
    '<nav class="nav" aria-label="Sections"><div class="wrap">' +
    '<a class="brand" href="#top"><i></i><b>' + esc(S.shortBrand) + '</b><span>/workspace</span></a>' +
    '<ul class="pill">' +
    '<li><a href="#profile">Profile</a></li><li><a href="#experience">Experience</a></li>' +
    '<li><a href="#projects">Projects</a></li><li><a href="#skills">Skills</a></li><li><a href="#contact">Contact</a></li>' +
    '</ul>' +
    (S.openToRoles ? '<span class="status"><i></i>open to roles</span>' : '') +
    '<a class="cta" href="#contact">Contact</a></div></nav>'
  );

  /* Hero */
  var btns = '<a class="btn p" href="' + esc(h.primaryButton.href) + '">' + esc(h.primaryButton.label) + '</a>' +
             '<a class="btn" href="' + esc(h.secondaryButton.href) + '">' + esc(h.secondaryButton.label) + '</a>';
  if (h.resumeButton && h.resumeButton.href) btns += '<a class="btn" href="' + esc(h.resumeButton.href) + '">' + esc(h.resumeButton.label) + '</a>';
  var stats = h.stats.map(function (x) {
    return '<div class="stat"><div class="v">' + esc(x.value) + '</div><div class="l">' + esc(x.label) + '</div></div>';
  }).join("");
  out.push(
    '<header class="hero" id="top"><div class="wrap">' +
    '<p class="eyebrow">' + esc(h.eyebrow) + '</p>' +
    '<h1>' + accent(h.headline) + '</h1>' +
    '<p class="lead">' + bold(h.intro) + '</p>' +
    '<div class="btns">' + btns + '</div>' +
    '<div class="ov"><div class="ovh"><span>' + esc(h.statsTitle) + '</span><span>' + esc(h.statsRight) + '</span></div>' +
    '<div class="stats">' + stats + '</div></div></div></header>'
  );

  /* Ticker */
  var set = S.ticker.map(function (t) { return '<span class="t">' + esc(t) + '</span><span class="d">◆</span>'; }).join("");
  out.push('<div class="ticker" aria-label="Skills"><div class="track"><div class="set">' + set + '</div><div class="set" aria-hidden="true">' + set + '</div></div></div>');

  /* Profile */
  var avatar = '<img src="' + esc(S.photo) + '" alt="' + esc(S.name) + '" id="photo">';
  var flow = p.howIWork.steps.map(function (s) { return '<span class="s">' + esc(s) + '</span>'; }).join('<span class="a">→</span>');
  var li = function (arr) { return "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };
  out.push(
    '<section class="blk" id="profile"><div class="wrap">' + h2("01", p) +
    '<div class="pgrid"><div class="card id"><div class="av"><div class="in" id="avatar">' + avatar + '</div></div>' +
    '<h3>' + esc(S.name) + '</h3><div class="m">' + esc(S.roleLine) + '</div></div>' +
    '<div class="card who"><p class="lab">Who I am</p><h3>' + esc(p.whoTitle) + '</h3>' +
    p.who.map(function (x) { return "<p>" + bold(x) + "</p>"; }).join("") + '</div></div>' +
    '<div class="row3"><div class="card edu"><p class="lab">Education</p><div class="big">' + esc(p.education.big) + '</div>' +
    '<div class="cap">' + esc(p.education.caption) + '</div><p>' + esc(p.education.text) + '</p></div>' +
    '<div class="two"><div class="card how"><p class="lab">How I work</p><div class="flow">' + flow + '</div><p>' + esc(p.howIWork.text) + '</p></div>' +
    '<div class="card cert"><p class="lab">Certifications</p>' + li(p.certifications) + '</div></div></div>' +
    '<div class="card pub" style="margin-top:18px"><p class="lab">Publication</p>' + li(p.publications) + '</div>' +
    '</div></section>'
  );

  /* Experience */
  var jobs = ex.jobs.map(function (j) {
    return '<article class="job" style="margin-bottom:18px"><div class="top"><h3>' + esc(j.role) + '</h3><span class="when">' + esc(j.when) + '</span></div>' +
           '<div class="org">' + esc(j.company) + '</div>' + li(j.points) + '</article>';
  }).join("");
  out.push('<section class="blk" id="experience"><div class="wrap">' + h2("02", ex) + jobs + '</div></section>');

  /* Projects */
  var pr = S.projects;
  var cards = pr.items.map(function (x) {
    return '<article class="proj"><span class="d">' + esc(x.date) + '</span><h3>' + esc(x.name) + '</h3><p>' + esc(x.text) + '</p>' +
           '<div class="tags">' + x.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div></article>';
  }).join("");
  out.push('<section class="blk" id="projects"><div class="wrap">' + h2("03", pr) + '<div class="plist">' + cards + '</div></div></section>');

  /* Skills */
  var sk = S.skills;
  var groups = sk.groups.map(function (g) {
    return '<div class="sk"><p class="lab">' + esc(g.name) + '</p><p>' + esc(g.items) + '</p></div>';
  }).join("");
  out.push('<section class="blk" id="skills"><div class="wrap">' + h2("04", sk) + '<div class="skills">' + groups + '</div></div></section>');

  /* Contact */
  var c = S.contact;
  var rows = c.items.map(function (x, i) {
    var val = x.href ? '<a href="' + esc(x.href) + '">' + esc(x.text) + '</a>' : '<span>' + esc(x.text) + '</span>';
    var btn = x.copy ? '<button class="copy" type="button" data-copy="' + esc(x.text) + '">Copy</button>' : '';
    return '<div><span class="k">' + esc(x.label) + '</span>' + val + btn + '</div>';
  }).join("");
  out.push(
    '<section class="blk" id="contact" style="padding-top:64px"><div class="wrap">' + h2("05", c) +
    '<div class="contact"><h2>' + accent(c.headline) + '</h2><p class="s">' + esc(c.text) + '</p><div class="cl">' + rows + '</div></div></div></section>' +
    '<footer><div class="wrap">' + esc(S.footer) + '</div></footer>'
  );

  document.getElementById("app").innerHTML = out.join("");

  /* Photo fallback: show initials if the photo file is missing */
  var img = document.getElementById("photo");
  if (img) img.addEventListener("error", function () { document.getElementById("avatar").textContent = S.initials || "VR"; });

  /* Copy buttons */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button.copy");
    if (!b) return;
    var text = b.getAttribute("data-copy");
    try {
      navigator.clipboard.writeText(text).then(
        function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); },
        function () { b.textContent = "Select and copy"; });
    } catch (err) { b.textContent = "Select and copy"; }
  });
})();
