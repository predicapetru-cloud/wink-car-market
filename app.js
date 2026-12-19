const cars = [
  { id: 1, name: "BMW i5 M60", category: "Electric", price: 580000, speed: 88, accel: 91, brake: 84, desc: "Limuzină electrică premium, cu performanță M și confort pentru călătoriile lungi.", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85", fallback: "images/bmw-i5.svg", art: "linear-gradient(135deg,#d8e5e8,#778f99)" },
  { id: 2, name: "Audi A6 e-tron", category: "Electric", price: 420000, speed: 82, accel: 86, brake: 80, desc: "Berlină electrică elegantă, eficientă și echipată pentru uz zilnic.", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85", fallback: "images/audi-a6.svg", art: "linear-gradient(135deg,#d7dcde,#87949a)" },
  { id: 3, name: "Mercedes-Benz AMG GT", category: "Sport", price: 760000, speed: 94, accel: 92, brake: 86, desc: "Coupé GT cu caracter deosebit, tehnologie de vârf și traiectorie precisă.", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85", fallback: "images/mercedes-amg.svg", art: "linear-gradient(135deg,#b4bbc8,#65717d)" },
  { id: 4, name: "Porsche 911 Carrera", category: "Sport", price: 690000, speed: 91, accel: 88, brake: 89, desc: "Automobil sport iconic, echilibrat și pregătit atât pentru drum, cât și pentru circuit.", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85", fallback: "images/porsche-911.svg", art: "linear-gradient(135deg,#efbdb5,#b16c64)" },
  { id: 5, name: "BMW X5 xDrive50e", category: "SUV", price: 575000, speed: 86, accel: 84, brake: 82, desc: "SUV premium plug-in hybrid cu spațiu generos și tracțiune integrală.", image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=900&q=85", fallback: "images/bmw-x5.svg", art: "linear-gradient(135deg,#cbcbb6,#7f846d)" },
  { id: 6, name: "Dacia Duster Extreme", category: "SUV", price: 118000, speed: 64, accel: 56, brake: 70, desc: "SUV accesibil, robust și practic, construit pentru oraș și drumuri de țară.", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85", fallback: "images/dacia-duster.svg", art: "linear-gradient(135deg,#dcbf82,#a78b58)" },
  { id: 7, name: "Volkswagen Golf GTI", category: "Compact", price: 235000, speed: 80, accel: 82, brake: 78, desc: "Hot hatch complet echilibrat, cu reactivitate și confort zilnic.", image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=85", fallback: "images/vw-golf.svg", art: "linear-gradient(135deg,#f3a08a,#a9514b)" },
  { id: 8, name: "Toyota GR86", category: "Sport", price: 210000, speed: 78, accel: 79, brake: 76, desc: "Coupé ușor, cu propulsie spate, proiectat pentru șofatul plin de expresivitate.", image: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=900&q=85", fallback: "images/toyota-gr86.svg", art: "linear-gradient(135deg,#acd1e2,#648da5)" },
  { id: 9, name: "Ford Mustang GT", category: "Muscle", price: 390000, speed: 87, accel: 90, brake: 74, desc: "Muscle car american cu motor V8, sunet puternic și personalitate agresivă.", image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=900&q=85", fallback: "images/mustang-gt.svg", art: "linear-gradient(135deg,#96bdd4,#55799a)" },
];

let favorites = new Set(JSON.parse(localStorage.getItem("carFavorites") || "[]"));
let balance = Number(localStorage.getItem("carBalance") || 2500000);
let activeView = "catalog";
let selectedCar = null;

const grid = document.getElementById("carGrid");
const search = document.getElementById("search");
const category = document.getElementById("category");
const sort = document.getElementById("sort");

function money(value) {
  return value.toLocaleString("ro-RO") + " lei";
}

function render() {
  document.getElementById("balance").textContent = money(balance);
  document.getElementById("favoriteCount").textContent = favorites.size;

  let filtered = cars.filter(car => activeView === "catalog" || favorites.has(car.id));
  const term = search.value.trim().toLowerCase();
  if (term) filtered = filtered.filter(car => car.name.toLowerCase().includes(term) || car.category.toLowerCase().includes(term));
  if (category.value !== "all") filtered = filtered.filter(car => car.category === category.value);

  if (sort.value === "priceAsc") filtered.sort((a,b) => a.price - b.price);
  if (sort.value === "priceDesc") filtered.sort((a,b) => b.price - a.price);
  if (sort.value === "speed") filtered.sort((a,b) => b.speed - a.speed);

  document.getElementById("sectionTitle").textContent = activeView === "favorites" ? "Favorite" : "Mașini disponibile";

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty"><strong>Nicio mașină găsită.</strong><br>Încearcă altă căutare sau categorie.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(car => `
    <article class="car-card" data-id="${car.id}">
      <button class="favorite ${favorites.has(car.id) ? "saved" : ""}" data-favorite="${car.id}" aria-label="Adaugă la favorite">${favorites.has(car.id) ? "♥" : "♡"}</button>
      <div class="card-art" style="--art-bg:${car.art}">
        <img class="car-photo" src="${car.image}" alt="${car.name}" loading="lazy" onerror="this.onerror=null;this.src='${car.fallback}'" />
      </div>
      <div class="card-info">
        <div>
          <span class="card-category">${car.category}</span>
          <h3>${car.name}</h3>
        </div>
        <div class="card-price"><span>Preț</span><strong>${money(car.price)}</strong></div>
      </div>
    </article>
  `).join("");
}

function openModal(car) {
  selectedCar = car;
  const modal = document.getElementById("detailModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("modalVisual").style.cssText = `--art-bg:${car.art}`;
  document.getElementById("modalVisual").innerHTML = `<img class="modal-photo" src="${car.image}" alt="${car.name}" onerror="this.onerror=null;this.src='${car.fallback}'" />`;
  document.getElementById("modalCategory").textContent = car.category;
  document.getElementById("modalName").textContent = car.name;
  document.getElementById("modalDesc").textContent = car.desc;
  document.getElementById("modalSpeed").textContent = car.speed + "/100";
  document.getElementById("modalAccel").textContent = car.accel + "/100";
  document.getElementById("modalBrake").textContent = car.brake + "/100";
  const button = document.getElementById("buyButton");
  button.textContent = `Cumpără — ${money(car.price)}`;
  button.disabled = balance < car.price;
}

function closeModal() {
  document.getElementById("detailModal").classList.remove("open");
  document.getElementById("detailModal").setAttribute("aria-hidden", "true");
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}

grid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    event.stopPropagation();
    const id = Number(favoriteButton.dataset.favorite);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    localStorage.setItem("viceFavorites", JSON.stringify([...favorites]));
    render();

    let installPrompt = null;
    const installButton = document.getElementById("installButton");

    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      installPrompt = event;
      installButton.hidden = false;
    });

    installButton.addEventListener("click", async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      installButton.hidden = true;
    });

    window.addEventListener("appinstalled", () => {
      installButton.hidden = true;
      toast("Wink a fost instalată");
    });

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
    }

    const scannerModal = document.getElementById("scannerModal");
    const openScanner = document.getElementById("openScanner");
    const closeScanner = document.getElementById("closeScanner");
    const cameraFeed = document.getElementById("cameraFeed");
    const scanCanvas = document.getElementById("scanCanvas");
    const scanPreview = document.getElementById("scanPreview");
    const captureButton = document.getElementById("captureButton");
    const retryButton = document.getElementById("retryButton");
    const scanFrame = document.getElementById("scanFrame");
    const scanResult = document.getElementById("scanResult");
    let cameraStream = null;

    async function openCameraScanner() {
      scannerModal.classList.add("open");
      scannerModal.setAttribute("aria-hidden", "false");
      scanPreview.hidden = true;
      cameraFeed.hidden = false;
      scanFrame.hidden = false;
      captureButton.hidden = false;
      retryButton.hidden = true;
      scanResult.hidden = true;

      if (!navigator.mediaDevices?.getUserMedia) {
        scanResult.hidden = false;
        scanResult.innerHTML = "<strong>Camera indisponibilă</strong>Deschide Wink în Chrome sau Safari pe HTTPS și permite accesul la cameră.";
        captureButton.hidden = true;
        return;
      }

      try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });
        cameraFeed.srcObject = cameraStream;
      } catch (error) {
        scanResult.hidden = false;
        scanResult.innerHTML = "<strong>Acces la cameră blocat</strong>Permite accesul la cameră în setările browserului și încercați din nou.";
        captureButton.hidden = true;
      }
    }

    function closeCameraScanner() {
      scannerModal.classList.remove("open");
      scannerModal.setAttribute("aria-hidden", "true");
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
      }
      cameraFeed.srcObject = null;
    }

    function analyzeCapturedFrame() {
      const context = scanCanvas.getContext("2d", { willReadFrequently: true });
      scanCanvas.width = cameraFeed.videoWidth || 1280;
      scanCanvas.height = cameraFeed.videoHeight || 720;
      context.drawImage(cameraFeed, 0, 0, scanCanvas.width, scanCanvas.height);
      scanPreview.src = scanCanvas.toDataURL("image/jpeg", 0.82);

      const width = scanCanvas.width;
      const height = scanCanvas.height;
      const pixels = context.getImageData(0, 0, width, height).data;
      let red = 0, green = 0, blue = 0, count = 0;
      const step = Math.max(4, Math.floor(pixels.length / 4000 / 4) * 4);

      for (let i = 0; i < pixels.length; i += step * 4) {
        const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
        if (r + g + b > 45 && r + g + b < 690) {
          red += r; green += g; blue += b; count++;
        }
      }
      if (!count) count = 1;
      return { r: red / count, g: green / count, b: blue / count };
    }

    function findClosestCar(color) {
      const palettes = {
        "BMW i5 M60": [100, 120, 130],
        "Audi A6 e-tron": [125, 135, 140],
        "Mercedes-Benz AMG GT": [100, 110, 125],
        "Porsche 911 Carrera": [210, 120, 110],
        "BMW X5 xDrive50e": [140, 145, 125],
        "Dacia Duster Extreme": [190, 140, 70],
        "Volkswagen Golf GTI": [220, 80, 70],
        "Toyota GR86": [80, 160, 200],
        "Ford Mustang GT": [45, 120, 180]
      };
      let best = cars[0];
      let bestDistance = Infinity;
      Object.entries(palettes).forEach(([name, palette]) => {
        const distance = Math.hypot(color.r - palette[0], color.g - palette[1], color.b - palette[2]);
        const car = cars.find(item => item.name === name);
        if (car && distance < bestDistance) {
          bestDistance = distance;
          best = car;
        }
      });
      const confidence = Math.max(52, Math.round(96 - bestDistance / 3));
      return { car: best, confidence: Math.min(confidence, 91) };
    }

    openScanner.addEventListener("click", openCameraScanner);
    closeScanner.addEventListener("click", closeCameraScanner);
    document.querySelector(".scanner-backdrop").addEventListener("click", closeCameraScanner);

    captureButton.addEventListener("click", () => {
      if (!cameraFeed.videoWidth) {
        toast("Așteaptă ca camera să se activeze");
        return;
      }
      const color = analyzeCapturedFrame();
      const match = findClosestCar(color);

      cameraFeed.hidden = true;
      scanPreview.hidden = false;
      scanFrame.hidden = true;
      captureButton.hidden = true;
      retryButton.hidden = false;
      scanResult.hidden = false;
      scanResult.innerHTML = `<strong>${match.car.name}</strong>
        Potrivire orientativă: ${match.confidence}% · ${match.car.category}<br>
        <span>Preț estimat: ${money(match.car.price)}</span>`;
    });

    retryButton.addEventListener("click", openCameraScanner);
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && scannerModal.classList.contains("open")) closeCameraScanner();
    });
    return;
  }
  const card = event.target.closest(".car-card");
  if (card) openModal(cars.find(car => car.id === Number(card.dataset.id)));
});

document.querySelectorAll(".nav-link[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    activeView = button.dataset.view;
    document.querySelectorAll(".nav-link").forEach(item => item.classList.toggle("active", item === button));
    render();
  });
});

[search, category, sort].forEach(control => control.addEventListener("input", render));

document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.querySelector(".modal-close").addEventListener("click", closeModal);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

document.getElementById("buyButton").addEventListener("click", () => {
  if (!selectedCar || balance < selectedCar.price) return;
  balance -= selectedCar.price;
  localStorage.setItem("viceBalance", String(balance));
  document.getElementById("balance").textContent = money(balance);
  toast(`${selectedCar.name} a fost adăugată în garaj`);
  closeModal();
});

render();
