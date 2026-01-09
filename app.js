const videos = {
  web: [
    "https://www.youtube.com/watch?v=ELSm-G201Ls&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb","https://www.youtube.com/watch?v=z95mZVUcJ-E&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=2","https://www.youtube.com/watch?v=xOinGb2MZSk&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=3","https://www.youtube.com/watch?v=nKPbfIU442g&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=4","https://www.youtube.com/watch?v=DFg1V-rO6Pg&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=5",
    "https://www.youtube.com/watch?v=HtKqSJX7VoM&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=6","https://www.youtube.com/watch?v=9ZJ-K-zk_Go&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=7","https://www.youtube.com/watch?v=hikoV1Q9EzY&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=8","https://www.youtube.com/watch?v=TbzrOz8HbFM&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=9","https://www.youtube.com/watch?v=EbMi1Qj4rVE&list=PLE8uP447fYpgOwKgbypiCGSz7veY2MLGb&index=10", "11c1ChzeZG8", "TdITcVD64zI"
    ],
python: [
  "6NgEgPD82Zo","FboTr4foiJE","TQc7y-kVlaQ","ZyLz5SUMzNY","pYVVPqphPS0","ojiMGOqwwCE","ZSYQ13iMbYA","8mI2BknQ_NI","h2UmZb1jUx8","oZB_n0vSCak",
  "zAGn--QNmg8","n46kqcHQ1oo","Uj06qTrh7ws","MdKOjS8-oNw","https://www.youtube.com/watch?v=n53t8CtaLrM&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA","https://www.youtube.com/watch?v=lEpLATPNh1s&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=2","https://www.youtube.com/watch?v=1pyh2D6uS6s&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=3","https://www.youtube.com/watch?v=sZXGxB2kX-o&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=4","https://www.youtube.com/watch?v=EFrk0S0LakU&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=5","https://www.youtube.com/watch?v=UsjT7mJTNYQ&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=6",
  "https://www.youtube.com/watch?v=iepXz8l2qhI&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=7","https://www.youtube.com/watch?v=nFPHjtlj8h0&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=8","https://www.youtube.com/watch?v=bbQADSrLVSA&list=PL9SnRnlzoyX2LYPca56ZO9SMRKrlRXiQA&index=9",
],

java: [
  "hzaxYyLDpGw","https://www.youtube.com/watch?v=1AJcbYEJbpE&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=3","https://www.youtube.com/watch?v=KeziE5HMDTw&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=4","https://www.youtube.com/watch?v=gZEPoNBnwBI&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=6","https://www.youtube.com/watch?v=3GCrSjlmRFQ&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=7","https://www.youtube.com/watch?v=0nnwS2AFeT4&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=8","https://www.youtube.com/watch?v=wkrRDMs8n7g&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=10","https://www.youtube.com/watch?v=euVGN4G9Kqk&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=11","https://www.youtube.com/watch?v=z8khALlwevk&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=13","https://www.youtube.com/watch?v=mgfPuS7WJ-g&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=14",
  "https://www.youtube.com/watch?v=VhnwuxCy9TQ&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=15","https://www.youtube.com/watch?v=lIKWRbGlD8A&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=16","https://www.youtube.com/watch?v=hyPOIvOEEEk&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=18","https://www.youtube.com/watch?v=BZ5uor8af2g&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=19","https://www.youtube.com/watch?v=mHs1bmLEZKM&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=17","https://www.youtube.com/watch?v=rafl4pOYDD8&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=20","https://www.youtube.com/watch?v=rafl4pOYDD8&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=20","https://www.youtube.com/watch?v=aKtLuJTABvM&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=23","https://www.youtube.com/watch?v=8RLhFt4i5FM&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=24","https://www.youtube.com/watch?v=oHRybSC5TqE&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=25",
  "https://www.youtube.com/watch?v=ur06Ut63g0U&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=27","https://www.youtube.com/watch?v=a9GzmbLRI8E&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=28","https://www.youtube.com/watch?v=XP4QvOVaXFg&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=29","https://www.youtube.com/watch?v=t54R_DKTz2Q&list=PL0IqldEOlASZicThb2R4qxRSoMA8OGtss&index=30",
],

otros: [
  "WsUgdyb8qPQ", "RvyBCv12O5k", "0YkIALPWqeU", "wwKMgZXhcOg", "LVDbBKnIxws", "GB03WZ8eRH4", "EjmLovrPdUU", "Qqky0A0I-Gs", "R7wUI2hAgvU", "4UEm1XkJI1A", "Z3_f6a-YrY8", "6WX3RH25o8M", "yhX-fyFpI6A", "lPFlV-ISzks", "CM2iJg8akCM"
]

};

const titles = {
  web: "Programación Full",
  python: "Matemáticas",
  java: "Idiomas",
  otros: "Otros"
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("preloader").classList.add("hide");
  loadCategory("web", document.querySelector(".sidebar li"));
});

function loadCategory(category, el) {
  const container = document.getElementById("video-container");
  const title = document.getElementById("category-title");

  container.innerHTML = "";
  title.textContent = titles[category];

  videos[category].forEach((id, index) => {
    const card = document.createElement("div");
    card.className = "video-card";
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${id}"
        loading="lazy"
        allowfullscreen>
      </iframe>
    `;

    container.appendChild(card);
  });

  document.querySelectorAll(".sidebar li")
    .forEach(li => li.classList.remove("active"));

  if (el) el.classList.add("active");
  closeMenu();
}

function toggleMenu() {
  document.getElementById("sidebar").classList.toggle("open");
  document.querySelector(".overlay").classList.toggle("show");
}

function closeMenu() {
  document.getElementById("sidebar").classList.remove("open");
  document.querySelector(".overlay").classList.remove("show");
}
