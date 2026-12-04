(function () {
  var picker = document.querySelector(".os-picker");
  var sections = document.querySelectorAll(".os-section");
  if (!picker || !sections.length) return;

  var inputs = picker.querySelectorAll('input[name="os"]');
  var options = [];
  for (var i = 0; i < inputs.length; i++) options.push(inputs[i].value);

  function mapOS(s) {
    s = (s || "").toLowerCase();
    if (!s) return "";
    if (s.indexOf("android") !== -1) return "linux";
    if (/iphone|ipad|ipod/.test(s) || /(^|[^a-z])ios([^a-z]|$)/.test(s)) return "macos";
    if (s.indexOf("mac") !== -1) return "macos";
    if (s.indexOf("win") !== -1) return "windows";
    if (s.indexOf("linux") !== -1 || s.indexOf("cros") !== -1 || s.indexOf("chrome os") !== -1) return "linux";
    return "";
  }

  function detect() {
    var platform = navigator.userAgentData && navigator.userAgentData.platform;
    return mapOS(platform) || mapOS(navigator.userAgent) || mapOS(navigator.platform);
  }

  function stored() {
    try {
      return localStorage.getItem("os");
    } catch (e) {
      return "";
    }
  }

  function remember(os) {
    try {
      localStorage.setItem("os", os);
    } catch (e) {}
  }

  function known(os) {
    return options.indexOf(os) !== -1;
  }

  function apply(os) {
    if (!known(os)) os = options[0];
    for (var i = 0; i < sections.length; i++) {
      sections[i].hidden = sections[i].getAttribute("data-os").split(" ").indexOf(os) === -1;
    }
    for (var j = 0; j < inputs.length; j++) inputs[j].checked = inputs[j].value === os;
    picker.hidden = false;
    return os;
  }

  function osForHash(hash) {
    var id = (hash || "").replace(/^#/, "");
    if (!id) return "";
    var el;
    try {
      el = document.getElementById(decodeURIComponent(id));
    } catch (e) {
      return "";
    }
    var section = el && el.closest(".os-section");
    return section ? section.getAttribute("data-os") : "";
  }

  var fromHash = osForHash(location.hash);
  var os = known(fromHash) ? fromHash : known(stored()) ? stored() : detect();
  apply(os);

  picker.addEventListener("change", function (e) {
    if (e.target && e.target.name === "os") remember(apply(e.target.value));
  });

  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href^="#"]');
    if (!link) return;
    var next = osForHash(link.getAttribute("href"));
    if (known(next)) remember(apply(next));
  });
})();
