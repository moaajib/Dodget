const examples = [
  {
    title: "Japan trip",
    icon: "plane",
    days: 21,
    color: "#ff802e",
    hue: 0,
    shape: "",
  },
  {
    title: "Birthday",
    icon: "heart",
    days: 14,
    color: "#fca4da",
    hue: -70,
    shape: "rounded",
  },
  {
    title: "Graduation",
    icon: "calendar",
    days: 32,
    color: "#90d9ff",
    hue: 185,
    shape: "diamond",
  },
];
const scene = document.querySelector(".scene");
const dots = document.querySelector("#dots");
const total = 70;
let current = 0;

function show(index) {
  current = (index + examples.length) % examples.length;
  const example = examples[current];
  const target = new Date();
  target.setDate(target.getDate() + example.days);
  scene.style.setProperty("--accent", example.color);
  scene.style.setProperty("--hue", example.hue + "deg");
  document.querySelector("#title").textContent = example.title;
  document.querySelector("#symbol").setAttribute("href", "#" + example.icon);
  document.querySelector("#date").textContent = target.toLocaleDateString(
    "en-US",
    { month: "short", day: "numeric", year: "numeric" },
  );
  document.querySelector("#days").textContent = example.days + " days left";
  document.querySelector("#percent").textContent =
    Math.round((100 * (total - example.days)) / total) + "% complete";
  dots.className = example.shape;
  dots.replaceChildren();
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("i");
    if (i < total - example.days) dot.className = "passed";
    dots.append(dot);
  }
  document
    .querySelectorAll("#pages i")
    .forEach((page, i) => page.classList.toggle("active", i === current));
}
const [prev, next] = scene.querySelectorAll("button");
prev.onclick = () => show(current - 1);
next.onclick = () => show(current + 1);
show(0);

const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
