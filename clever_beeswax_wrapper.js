(function (w, d) {

  var s = d.createElement("script");
  var targetId = "";

  try {
    targetId = w.name || (w.frameElement && w.frameElement.getAttribute("id")) || "";
  } catch (e) {
    targetId = w.name || "";
  }

  s.id = "CleverCoreLoader101063";
  s.src = "https://scripts.cleverwebserver.com/50ebed5d90159340893bdfb9eaa275cc.js";
  s.async = true;

  s.setAttribute("data-target", targetId);
  s.setAttribute("data-callback", "");
  s.setAttribute("data-callback-url-click", "{{CLICK_URL_ESC}}");
  s.setAttribute("data-callback-url-view", "");

  var anchor = d.getElementsByTagName("script")[0] || d.head || d.body;

  if (anchor && anchor.parentNode) {
    anchor.parentNode.insertBefore(s, anchor);
  } else {
    d.body.appendChild(s);
  }

})(window, document);
