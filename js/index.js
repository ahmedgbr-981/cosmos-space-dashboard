// WRITE YOUR JS CODE HERE

const today = document.getElementById("today-in-space");
const launches = document.getElementById("launches");
const planets = document.getElementById("planets");

const sideBtns = document.querySelectorAll("nav a");

function hideAll() {
  today.classList.add("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");
}

function removeActiveStyles() {
  sideBtns[0].classList.remove("bg-blue-500/10", "text-blue-400");
  sideBtns[1].classList.remove("bg-blue-500/10", "text-blue-400");
  sideBtns[2].classList.remove("bg-blue-500/10", "text-blue-400");
}

sideBtns[0].addEventListener("click", () => {
  hideAll();
  removeActiveStyles();
  today.classList.remove("hidden");
  sideBtns[0].classList.add("bg-blue-500/10", "text-blue-400");
});
sideBtns[1].addEventListener("click", () => {
  hideAll();
  removeActiveStyles();
  launches.classList.remove("hidden");
  sideBtns[1].classList.add("bg-blue-500/10", "text-blue-400");
});
sideBtns[2].addEventListener("click", () => {
  hideAll();
  removeActiveStyles();
  planets.classList.remove("hidden");
  sideBtns[2].classList.add("bg-blue-500/10", "text-blue-400");
});

 async function getApod() {
  document.getElementById("apod-loading").classList.remove("hidden");
  let resp = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=xufhfiPDVm6FVeKDbGagrGjYRFsIQ2ekpM4sgnZ2",
  );
  let data = await resp.json();
  console.log(data);

  const date = new Date(`${data.date}`);

  const formattedDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  document.getElementById("apod-loading").classList.add("hidden");
  console.log(formattedDate);
  document.getElementById("formattedDate").innerHTML = formattedDate;
  document.getElementById("formattedDate2").innerHTML = formattedDate;
  document.getElementById("formattedDate3").innerHTML = formattedDate;
  document.getElementById("apod-date-info").innerHTML = formattedDate;
  document.getElementById("apod-image").setAttribute("src", `${data.url}`);
  document.getElementById("apod-explanation").innerHTML = data.explanation;
} 

getApod();

console.log("ok");

const launshes = document.querySelectorAll("#launches-grid > div");
console.log(launshes);

 async function getLunshes() {
  try{
    let resp = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=4",
  );
  let data = await resp.json();
  console.log(data.results);
  let finalData = data.results;

  const dateObj = new Date(finalData[0].net);

  const formattedDate = dateObj.toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }); // 2026-06-03
  const formattedTime = dateObj.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });

  document.getElementById("featuredLaunchImg").setAttribute("src", `${finalData[0].image.image_url}`);
  document.getElementById("featuredLaunchName").innerHTML = finalData[0].name;
  document.getElementById("featuredLaunchCredit").innerHTML =
  finalData[0].launch_service_provider.name;
  document.getElementById("rocketName").innerHTML =
  finalData[0].rocket.configuration.name;
  document.getElementById("LaunchDate").innerHTML = formattedDate;
  document.getElementById("LaunchTime").innerHTML = formattedTime + " UTC";
  let country = finalData[0].pad.country.name;
  let location = finalData[0].pad.location.name;
  document.getElementById("LaunchCountry").innerHTML = country;
  document.getElementById("LaunchLocation").innerHTML = location;
  document.getElementById("featuredLaunchDescription").innerHTML =
    finalData[0].mission?.description || "No description available";;
  console.log(finalData[1].name);

  for (let i = 0; i < launshes.length; i++) {
    const h4 = launshes[i].querySelector("h4");
    h4.innerHTML = finalData[i + 1].name;
    const credit = launshes[i].querySelector(".credit");
    credit.innerHTML = finalData[i + 1].launch_service_provider.name;
    const lanchImg = launshes[i].querySelector(".lanchImg");
    lanchImg.setAttribute("src", `${finalData[i + 1].image.image_url}`);

    const dateObj = new Date(finalData[i + 1].net);

    const formattedDate = dateObj.toLocaleDateString("en-CA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const formattedTime = dateObj.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    });

    const launchDate = launshes[i].querySelector(".launchDate");
    launchDate.innerHTML = formattedDate;
    const launchTime = launshes[i].querySelector(".launchTime");
    launchTime.innerHTML = formattedTime;

    const launchLoc = launshes[i].querySelector(".launchLoc");
    launchLoc.innerHTML = finalData[i + 1].pad.location.name;
  }
  }
  catch{
         console.error("Failed to load launches:", err);
  // document.getElementById("featuredLaunchImg").setAttribute("src", "Pic Not Available");

  }
}

getLunshes();

async function GetPlanteDisc() {
  let resp = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets",
  );
  let data = await resp.json();
  let solarSystem = data.bodies;
  console.log(solarSystem);
  console.log(solarSystem[0].englishName);

  displayDisc(solarSystem);
}

GetPlanteDisc();

const planetsGrid = document.querySelectorAll("#planets-grid > div");
const planetDisc = document.getElementById("Disc");

function displayDisc(data) {
  for (let i = 0; i < planetsGrid.length; i++) {
    planetsGrid[i].addEventListener("click", () => {
      console.log("ok");
      let box = "";

      box += ` 
    <div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
          <div
            class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
            <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
              <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
                <img id="planet-detail-image" class="w-full h-full object-contain" src="${data[i].image}"
                  alt="earth planet detailed realistic render with clouds and continents" />
              </div>
              <div class="flex-1">
                <div class="flex items-center justify-between mb-3 md:mb-4">
                  <h3 id="planet-detail-name" class="text-2xl md:text-3xl font-space font-bold">
                    ${data[i].englishName}
                  </h3>
                  <button class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
                <p id="planet-detail-description"
                  class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                  ${data[i].description}
                </p>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
              <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-ruler text-xs"></i>
                  <span class="text-xs">Semimajor Axis</span>
                </p>
                <p id="planet-distance" class="text-sm md:text-lg font-semibold">
                  ${data[i].semimajorAxis.toLocaleString()} KM
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-circle"></i>
                  Mean Radius
                </p>
                <p id="planet-radius" class="text-lg font-semibold">
                  ${data[i].meanRadius}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-weight"></i>
                  Mass
                </p>
                <p id="planet-mass" class="text-lg font-semibold">
                  ${data[i].mass.massValue} × 10<sup>${data[i].mass.massExponent}</sup> kg
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-compress"></i>
                  Density
                </p>
                <p id="planet-density" class="text-lg font-semibold">
                  ${data[i].density.toFixed(2)} g/cm<sup>3</sup>
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-sync-alt"></i>
                  Orbital Period
                </p>
                <p id="planet-orbital-period" class="text-lg font-semibold">
                  ${data[i].sideralOrbit.toFixed(1)}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-redo"></i>
                  Rotation Period
                </p>
                <p id="planet-rotation" class="text-lg font-semibold">
                  ${Math.ceil(data[i].sideralRotation)} hours
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-moon"></i>
                  Moons
                </p>
                <p id="planet-moons" class="text-lg font-semibold">${data[i].moons?.length || 0}</p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-arrows-alt-v"></i>
                  Gravity
                </p>
                <p id="planet-gravity" class="text-lg font-semibold">
                  ${data[i].gravity.toFixed(1)} m/s²
                </p>
              </div>
            </div>
          </div>
          <div class="space-y-6">
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                Discovery Info
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovered By</span>
                  <span id="planet-discoverer" class="font-semibold text-right">${data[i].discoveredBy ? data[i].discoveredBy : "Known since antiquity"}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovery Date</span>
                  <span id="planet-discovery-date" class="font-semibold">${data[i].discoveryDate ? data[i].discoveryDate :'Ancient'}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Body Type</span>
                  <span id="planet-body-type" class="font-semibold">${data[i].bodyType}</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Volume</span>
                  <span id="planet-volume" class="font-semibold">${(4/3*3.14159*(data[i].meanRadius)**3).toExponential(2)} <span style="color:#155DFC">OR</span> ${data[i].vol.volValue}x10<sup>${data[i].vol.volExponent}</sup></span>
                </div>
              </div>
            </div>
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                Quick Facts
              </h4>
              <ul id="planet-facts" class="space-y-3 text-sm">
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Mass: ${data[i].mass.massValue} × 10<sup>${data[i].mass.massExponent}</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Surface gravity: ${data[i].gravity.toFixed(1)} m/s²</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Density:${data[i].density.toFixed(2)} g/cm³</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Axial tilt: ${data[i].axialTilt}°</span>
                </li>
              </ul>
            </div>
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-satellite text-blue-400 mr-2"></i>
                Orbital Characteristics
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Perihelion</span>
                  <span id="planet-perihelion" class="font-semibold">${data[i].perihelion.toLocaleString()} KM</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Aphelion</span>
                  <span id="planet-aphelion" class="font-semibold">${data[i].aphelion.toLocaleString()} KM</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Eccentricity</span>
                  <span id="planet-eccentricity" class="font-semibold">${data[i].eccentricity}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Inclination</span>
                  <span id="planet-inclination" class="font-semibold">${data[i].inclination}°</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Axial Tilt</span>
                  <span id="planet-axial-tilt" class="font-semibold">${data[i].axialTilt}°</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Avg Temperature</span>
                  <span id="planet-temp" class="font-semibold">${data[i].avgTemp}°C</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Escape Velocity</span>
                  <span id="planet-escape" class="font-semibold">${data[i].escape.toLocaleString()} m/s</span>
                </div>
              </div>
            </div>
            <button class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
              <i class="fas fa-book mr-2"></i>Learn More
            </button>
          </div>
        </div>`;

      planetDisc.innerHTML = box;
    });
  }
}
