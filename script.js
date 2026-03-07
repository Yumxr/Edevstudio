(function () {
  // CUSTOM CURSOR
  var cursor = document.getElementById("cursor");
  var ring = document.getElementById("cursorRing");
  var mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;

  document.addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + "px"; cursor.style.top = my + "px";
  });
  function animRing() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + "px"; ring.style.top = ry + "px";
    requestAnimationFrame(animRing);
  }
  animRing();
  document.addEventListener("mouseleave", function () { cursor.style.opacity = "0"; ring.style.opacity = "0"; });
  document.addEventListener("mouseenter", function () { cursor.style.opacity = "1"; ring.style.opacity = "1"; });
  document.querySelectorAll("a,button,.pill,.feature-card,.service-card,.hosting-card,.seo-adv-item").forEach(function (el) {
    el.addEventListener("mouseenter", function () { ring.style.width = "52px"; ring.style.height = "52px"; ring.style.borderColor = "rgba(0,87,255,.9)"; });
    el.addEventListener("mouseleave", function () { ring.style.width = "36px"; ring.style.height = "36px"; ring.style.borderColor = "rgba(0,87,255,.5)"; });
  });

  // CANVAS WAVES
  var canvas = document.getElementById("bg-canvas");
  var ctx = canvas.getContext("2d");
  var W, H;
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);
  function WaveLine(i) {
    this.y = (i / 28) * H * 1.4 - H * 0.2;
    this.speed = 0.002 + Math.random() * 0.003;
    this.off = Math.random() * Math.PI * 2;
    this.amp = 20 + Math.random() * 60;
    this.freq = 0.003 + Math.random() * 0.005;
    this.alpha = 0.04 + Math.random() * 0.1;
  }
  WaveLine.prototype.draw = function (t) {
    ctx.beginPath(); ctx.moveTo(0, this.y);
    for (var x = 0; x <= W; x += 4) { ctx.lineTo(x, this.y + Math.sin(x * this.freq + t * this.speed * 300 + this.off) * this.amp); }
    ctx.strokeStyle = "rgba(0,87,255," + this.alpha + ")"; ctx.lineWidth = 0.8; ctx.stroke();
  };
  var lines = []; for (var i = 0; i < 28; i++) lines.push(new WaveLine(i));
  var t = 0;
  function animate() { ctx.clearRect(0, 0, W, H); t++; lines.forEach(function (l) { l.draw(t); }); requestAnimationFrame(animate); }
  animate();

  // MOBILE MENU
  window.toggleMobile = function () { document.getElementById("mobileMenu").classList.toggle("open"); };
  window.closeMobile = function () { document.getElementById("mobileMenu").classList.remove("open"); };

  // SCROLL REVEAL
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(function (el) { obs.observe(el); });

  // SMOOTH SCROLL for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = this.getAttribute("href");
      if (id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // CONTACT FORM (Web3Forms)
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var name = document.getElementById("fname");
      var email = document.getElementById("femail");
      var msg = document.getElementById("fmsg");

      [name, email, msg].forEach(function (f) { f.classList.remove("invalid", "valid"); });

      if (!name.value.trim()) {
        name.classList.add("invalid"); document.getElementById("err-name").style.display = "block"; valid = false;
      } else { name.classList.add("valid"); document.getElementById("err-name").style.display = "none"; }

      var emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailReg.test(email.value.trim())) {
        email.classList.add("invalid"); document.getElementById("err-email").style.display = "block"; valid = false;
      } else { email.classList.add("valid"); document.getElementById("err-email").style.display = "none"; }

      if (!msg.value.trim() || msg.value.trim().length < 10) {
        msg.classList.add("invalid"); document.getElementById("err-msg").style.display = "block"; valid = false;
      } else { msg.classList.add("valid"); document.getElementById("err-msg").style.display = "none"; }

      if (!valid) return;

      var btn = document.getElementById("submitBtn");
      document.getElementById("btnText").style.display = "none";
      document.getElementById("btnSpinner").style.display = "inline";
      btn.disabled = true;

      fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          btn.disabled = false;
          document.getElementById("btnText").style.display = "inline";
          document.getElementById("btnSpinner").style.display = "none";
          if (res.success) {
            form.style.display = "none";
            document.getElementById("formSuccess").style.display = "block";
          } else {
            document.getElementById("formError").style.display = "block";
          }
        })
        .catch(function () {
          btn.disabled = false;
          document.getElementById("btnText").style.display = "inline";
          document.getElementById("btnSpinner").style.display = "none";
          document.getElementById("formError").style.display = "block";
        });
    });
  }

  // FALLBACK: force all reveals visible after 1.5s (safety net)
  setTimeout(function() {
    document.querySelectorAll(".reveal").forEach(function(el) {
      el.classList.add("visible");
    });
  }, 1500);

})();
