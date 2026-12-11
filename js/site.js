[].forEach.call(document.getElementsByTagName("pre"), function (el) {
  el.classList.add("prettyprint");
});

prettyPrint();

[].forEach.call(document.querySelectorAll('[data-toggle="collapse"]'), function (button) {
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", function () {
    [].forEach.call(document.querySelectorAll(button.getAttribute("data-target")), function (menu) {
      var open = menu.classList.toggle("in");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
});
