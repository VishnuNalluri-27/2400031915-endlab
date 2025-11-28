//script.js
const projects = [
  { id:1, title:"Smart Attendance App", student:"A. Kumar", desc:"Face recognition based attendance system.", category:"AI/ML", year:2025, tags:["Python","ML"], srcThumb:"https://picsum.photos/seed/p1/800/600", srcLarge:"https://picsum.photos/seed/p1/1600/1200", link:"#"},
  { id:2, title:"E-commerce Fruit Store", student:"Varun", desc:"Responsive fruit store with cart & checkout.", category:"Web", year:2024, tags:["HTML","CSS","JS"], srcThumb:"https://picsum.photos/seed/p2/800/600", srcLarge:"https://picsum.photos/seed/p2/1600/1200", link:"#"},
  { id:3, title:"IoT Plant Monitor", student:"Priya", desc:"Environment monitor with notifications.", category:"IoT", year:2025, tags:["Arduino"], srcThumb:"https://picsum.photos/seed/p3/800/600", srcLarge:"https://picsum.photos/seed/p3/1600/1200", link:"#"}
];

const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");

const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalAuthor = document.getElementById("modalAuthor");
const modalDesc = document.getElementById("modalDesc");
const modalCategory = document.getElementById("modalCategory");
const modalYear = document.getElementById("modalYear");
const modalTags = document.getElementById("modalTags");
const modalSource = document.getElementById("modalSource");

const closeModalBtn = document.getElementById("closeModal");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

// Render gallery
function render() {
  gallery.innerHTML = "";
  projects.forEach((p, index) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${p.srcThumb}" class="thumb">
      <div class="card-meta">
        <strong>${p.title}</strong><br>
        <small>${p.student} • ${p.category}</small>
      </div>
    `;
    div.onclick = () => openModal(index);
    gallery.appendChild(div);
  });

  document.getElementById("count").textContent = projects.length;
}

render();

// Open modal
function openModal(index) {
  currentIndex = index;
  const p = projects[index];

  modalImg.src = p.srcLarge;
  modalTitle.textContent = p.title;
  modalAuthor.textContent = "by " + p.student;
  modalDesc.textContent = p.desc;
  modalCategory.textContent = p.category;
  modalYear.textContent = p.year;
  modalTags.innerHTML = "Tags: <strong>" + p.tags.join(" • ") + "</strong>";
  modalSource.href = p.link;

  modal.setAttribute("open", "");
}

// Close modal
function closeModal() {
  modal.removeAttribute("open");
}

closeModalBtn.onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };

// Navigation
prevBtn.onclick = () => navigate(-1);
nextBtn.onclick = () => navigate(1);

function navigate(direction) {
  currentIndex = (currentIndex + direction + projects.length) % projects.length;
  openModal(currentIndex);
}
