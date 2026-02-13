let bulb = document.getElementById("bulb");
let onBtn = document.getElementById("onBtn");
let offBtn = document.getElementById("offBtn");

onBtn.addEventListener("click", function() {
    bulb.classList.add("on");
});

offBtn.addEventListener("click", function() {
    bulb.classList.remove("on");
});
window.alert('This is a bulb')