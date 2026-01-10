// === VIDEOS ===
const videos = {
  web: [
    "ELSm-G201Ls","z95mZVUcJ-E","xOinGb2MZSk","nKPbfIU442g","DFg1V-rO6Pg","HtKqSJX7VoM",
    "9ZJ-K-zk_Go","hikoV1Q9EzY","TbzrOz8HbFM","EbMi1Qj4rVE","11c1ChzeZG8","TdITcVD64zI"
  ],
  python: [
    "6NgEgPD82Zo","FboTr4foiJE","TQc7y-kVlaQ","ZyLz5SUMzNY","pYVVPqphPS0","ojiMGOqwwCE",
    "ZSYQ13iMbYA","8mI2BknQ_NI","h2UmZb1jUx8","oZB_n0vSCak","zAGn--QNmg8","n46kqcHQ1oo",
    "Uj06qTrh7ws","MdKOjS8-oNw","n53t8CtaLrM","lEpLATPNh1s","1pyh2D6uS6s","sZXGxB2kX-o",
    "EFrk0S0LakU","UsjT7mJTNYQ","iepXz8l2qhI","nFPHjtlj8h0","bbQADSrLVSA"
  ],
  java: [
    "hzaxYyLDpGw","1AJcbYEJbpE","KeziE5HMDTw","gZEPoNBnwBI","3GCrSjlmRFQ","0nnwS2AFeT4",
    "wkrRDMs8n7g","euVGN4G9Kqk","z8khALlwevk","mgfPuS7WJ-g","VhnwuxCy9TQ","lIKWRbGlD8A",
    "hyPOIvOEEEk","BZ5uor8af2g","mHs1bmLEZKM","rafl4pOYDD8","aKtLuJTABvM","8RLhFt4i5FM",
    "oHRybSC5TqE","ur06Ut63g0U","a9GzmbLRI8E","XP4QvOVaXFg","t54R_DKTz2Q"
  ],
  otros: [
    "WsUgdyb8qPQ","RvyBCv12O5k","0YkIALPWqeU","wwKMgZXhcOg","LVDbBKnIxws","GB03WZ8eRH4",
    "EjmLovrPdUU","Qqky0A0I-Gs","R7wUI2hAgvU","4UEm1XkJI1A","Z3_f6a-YrY8","6WX3RH25o8M",
    "yhX-fyFpI6A","lPFlV-ISzks","CM2iJg8akCM"
  ]
};
const titles = {
  web: "Programación Full",
  python: "Matemáticas",
  java: "Idiomas",
  otros: "Otros",
  recursos: "Recursos"
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("preloader").classList.add("hide");
  loadCategory("web", document.querySelector(".sidebar li"));
});

// ================= VIDEO CATEGORIAS =================
function loadCategory(category, el) {
  const container = document.getElementById("video-container");
  const resourcesContainer = document.getElementById("resources-container");
  const title = document.getElementById("category-title");

  // Limpiar contenedores
  container.innerHTML = "";
  resourcesContainer.innerHTML = "";

  title.textContent = titles[category];

  if(category === "recursos") {
    loadResources();
  } else {
    videos[category].forEach((id, index) => {
      const card = document.createElement("div");
      card.className = "video-card";
      card.style.animationDelay = `${index * 0.05}s`;
      card.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}" loading="lazy" allowfullscreen></iframe>`;
      container.appendChild(card);
    });
  }

  document.querySelectorAll(".sidebar li").forEach(li => li.classList.remove("active"));
  if(el) el.classList.add("active");
  closeMenu();
}

// ================= MENU =================
function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("open");
  document.querySelector(".overlay").classList.toggle("show");
}
function closeMenu() {
  document.getElementById("sidebar").classList.remove("open");
  document.querySelector(".overlay").classList.remove("show");
}

// ================= RECURSOS =================
const resources = [
  {
    name: "VSCode",
    desc: "Editor de código multiplataforma",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg",
    web: "https://code.visualstudio.com/",
    download: null
  },
  {
    name: "Obsidian",
    desc: "Notas en markdown con enlaces entre ideas",
    img: "https://play-lh.googleusercontent.com/0WzNnQJyEuOyvkZvYVpGkQJEvOfEF9kBnbLnLQioqUAX_DlV6wP8hyH8BgVBHQa1V9A=w240-h480-rw",
    web: "https://obsidian.md/",
    download: null
  },
  {
    name: "Node.js",
    desc: "Entorno de JavaScript fuera del navegador",
    img: "https://nodejs.org/static/images/logo.svg",
    web: "https://nodejs.org/",
    download: null
  },
  {
    name: "GitHub",
    desc: "Plataforma de hosting de código",
    img: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
    web: "https://github.com/",
    download: null
  },
    {
    name: "Python",
    desc: "Python es un lenguaje de programación de alto nivel, versátil y de código abierto. ",
    img: "https://www.clipartmax.com/png/full/292-2923778_python-logo-clipart-realistic-python-programming-a-comprehensive-beginners-guide.png",
    web: "https://www.python.org/",
    download: null
  },
];

function loadResources() {
  const container = document.getElementById("resources-container");
  container.innerHTML = "";

  resources.forEach(res => {
    const card = document.createElement("div");
    card.className = "resource-card";

    card.innerHTML = `
      <img src="${res.img}" alt="${res.name}">
      <h3>${res.name}</h3>
      <p>${res.desc}</p>
      <a class="btn" href="${res.web}" target="_blank">Abrir Web</a>
      ${res.download ? `<a class="btn" href="${res.download}" download>Descargar</a>` : ""}
    `;

    container.appendChild(card);
  });
}
