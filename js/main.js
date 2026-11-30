(function(){
  var BP = 900;
  var toggle = document.getElementById("navtoggle");
  var list = document.getElementById("navlist");
  if (toggle && list) {
    toggle.addEventListener("click", function(){
      var open = list.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.documentElement.style.overflow = open && window.innerWidth <= BP ? "hidden" : "";
    });
  }
  var drops = document.querySelectorAll(".has-drop > button");
  for (var i = 0; i < drops.length; i++) {
    drops[i].addEventListener("click", function(e){
      var li = e.currentTarget.parentNode;
      var isOpen = li.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }
  window.addEventListener("resize", function(){
    if (window.innerWidth > BP && list) {
      list.classList.remove("open");
      document.documentElement.style.overflow = "";
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); }
    }
  });
  var qs = document.querySelectorAll(".faq-q");
  for (var j = 0; j < qs.length; j++) {
    qs[j].addEventListener("click", function(e){
      var item = e.currentTarget.parentNode;
      var ans = item.querySelector(".faq-a");
      var open = item.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
      ans.style.maxHeight = open ? ans.scrollHeight + "px" : "0px";
    });
  }
})();
