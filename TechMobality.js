function loco(){
    gsap.registerPlugin(ScrollTrigger);



const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});

locoScroll.on("scroll", ScrollTrigger.update);


ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});


ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

ScrollTrigger.refresh();
}
loco()


var clutter = "";

document.querySelector("#page2>h1").textContent.split("").forEach(function(dets){
    clutter += `<span>${dets}</span>`

    document.querySelector("#page2>h1").innerHTML = clutter;
})

function toggleSidePanel() {
  const panel = document.getElementById("sidePanel");
  panel.style.left = panel.style.left === "0px" ? "-220px" : "0px";
}

document.querySelectorAll(".dropdown-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    const container = this.nextElementSibling;
    if (container && container.classList.contains("dropdown-container")) {
      container.style.display = container.style.display === "flex" ? "none" : "flex";
    }
  });
});

function toggleDropdown(element) {
    const content = element.nextElementSibling;
    const arrow = element.querySelector(".arrow");

    if (!content || !arrow) return;

    const isOpen = content.style.display === "block";
    content.style.display = isOpen ? "none" : "block";
    arrow.textContent = isOpen ? "▾" : "▴";
}



function redirectToIndex() {
    window.location.href = 'contact.html';
}








