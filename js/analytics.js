(function () {
  // Public website ID from Umami Cloud's tracking code.
  var websiteId = "b62a4613-7499-4157-a640-99d591df735c";
  if (!/(^|\.)(martinhofseth\.com|oslospor\.no)$/.test(location.hostname)) return;

  var script = document.createElement("script");
  script.defer = true;
  script.src = "https://cloud.umami.is/script.js";
  script.dataset.websiteId = websiteId;
  document.head.appendChild(script);
})();
