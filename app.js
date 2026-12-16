const CERTIFICATES = [
  {
    id: "cableado-estructurado",
    title: "Fundamentos, Estándares y Buenas Prácticas en Cableado Estructurado",
    shortTitle: "Cableado Estructurado",
    issuer: "Brainamics — Instituto de Tecnología Aplicada",
    program: "Foundation Course",
    categories: ["cableado"],
    date: "21 Abr 2026",
    credits: "10.00 CECs",
    location: "Santiago de Chile",
    code: "14AE62B50-14AB815AD-3312EA1",
    accreditation: "ETA Approved School · ISO 17024",
    preview: "assets/previews/reinaldo-liendo-eslisch-cl-64964-68179-20260422-253d3a6edc.png",
    pdf: "reinaldo-liendo-eslisch-cl-64964-68179-20260422-253d3a6edc.pdf"
  },
  {
    id: "redes-lan-fibra",
    title: "Fundamentos de Redes LAN y Fibra Óptica",
    shortTitle: "Redes LAN y Fibra Óptica",
    issuer: "Brainamics — Instituto de Tecnología Aplicada",
    program: "Foundation Course · BFO080",
    categories: ["fibra", "redes"],
    date: null,
    credits: "10 CECs",
    location: "Santiago de Chile",
    code: null,
    accreditation: "ETA Approved School · ISO 17024",
    preview: "assets/previews/5701-examen-final-bfo080-v1-0e2b8046e9.png",
    pdf: "5701-examen-final-bfo080-v1-0e2b8046e9.pdf"
  },
  {
    id: "fusionadora-fibra",
    title: "Operador de Máquina Fusionadora de Fibra Óptica",
    shortTitle: "Fusionadora de Fibra Óptica",
    issuer: "Brainamics — Instituto de Tecnología Aplicada",
    program: "Foundation Course",
    categories: ["fibra"],
    date: null,
    credits: null,
    location: "Santiago de Chile",
    code: null,
    accreditation: "ETA Approved School · ISO 17024",
    preview: "assets/previews/5701-examen-final-operador-de-maquina-fusionadora-de-fibra-optica-fe4843ee62.png",
    pdf: "5701-examen-final-operador-de-maquina-fusionadora-de-fibra-optica-fe4843ee62.pdf"
  },
  {
    id: "seguridad-redes",
    title: "Fundamentos de Seguridad en Redes",
    shortTitle: "Seguridad en Redes",
    issuer: "Brainamics — Instituto de Tecnología Aplicada",
    program: "BTI111",
    categories: ["seguridad"],
    date: null,
    credits: "10 CECs",
    location: "Santiago de Chile",
    code: null,
    accreditation: "ETA Approved School · ISO 17024",
    preview: "assets/previews/5701-examen-final-bti111-fundamentos-de-seguridad-en-redes-8b210fa658.png",
    pdf: "5701-examen-final-bti111-fundamentos-de-seguridad-en-redes-8b210fa658.pdf"
  },
  {
    id: "cisco-conceptos-redes",
    title: "Conceptos Básicos de Redes",
    shortTitle: "Cisco: Conceptos de Redes",
    issuer: "Cisco Networking Academy",
    program: "Network Technician Career Path",
    categories: ["redes"],
    date: "08 Oct 2025",
    credits: null,
    location: "Liceo B. de Excel. Industrial Federico Schwager",
    code: null,
    accreditation: "Instructor: Erwin De La Fuente",
    preview: "assets/previews/Network_Technician_Career_Path_certificate_reinaldo-liendo-es-lisch-cl_a4e6a680-b291-4940-9a44-4dcbf53c4cb4.png",
    pdf: "Network_Technician_Career_Path_certificate_reinaldo-liendo-es-lisch-cl_a4e6a680-b291-4940-9a44-4dcbf53c4cb4.pdf"
  }
];

const trackEl = document.getElementById("cert-track");
const thumbsEl = document.getElementById("carousel-thumbs");
const counterEl = document.getElementById("carousel-counter");
const prevBtn = document.getElementById("carousel-prev");
const nextBtn = document.getElementById("carousel-next");
const filterButtons = Array.from(document.querySelectorAll(".filter-chip"));
const dialogEl = document.getElementById("cert-dialog");
const dialogTitleEl = document.getElementById("dialog-title");
const dialogIssuerEl = document.getElementById("dialog-issuer");
const dialogImgEl = document.getElementById("dialog-img");
const dialogDetailsEl = document.getElementById("dialog-details");
const dialogDownloadEl = document.getElementById("dialog-download");
const dialogCopyBtn = document.getElementById("dialog-copy-code");
const copyLabelEl = document.getElementById("copy-label");
const dialogCloseBtn = document.getElementById("dialog-close");
const printBtn = document.getElementById("print-btn");

let currentItems = CERTIFICATES;
let currentIndex = 0;
let activeCode = null;
let scrollTicking = false;

function createFactRow(label, value, isMono = false) {
  const row = document.createElement("div");
  row.className = "cert-fact";

  const dt = document.createElement("dt");
  dt.textContent = label;

  const dd = document.createElement("dd");
  dd.textContent = value;
  if (isMono) {
    dd.className = "is-mono";
  }

  row.append(dt, dd);
  return row;
}

function updateCarouselUI() {
  const total = currentItems.length;
  counterEl.textContent = `${currentIndex + 1} / ${total}`;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex >= total - 1;

  const thumbButtons = Array.from(thumbsEl.querySelectorAll(".thumb-btn"));
  thumbButtons.forEach((btn, idx) => {
    const isActive = idx === currentIndex;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

function goToSlide(index) {
  if (index < 0 || index >= currentItems.length) return;
  currentIndex = index;
  const slide = trackEl.children[index];
  if (slide) {
    trackEl.scrollTo({
      left: slide.offsetLeft,
      behavior: "smooth"
    });
  }
  updateCarouselUI();
}

function renderCertificates(filter) {
  currentItems = filter === "all"
    ? CERTIFICATES
    : CERTIFICATES.filter((cert) => cert.categories.includes(filter));
  currentIndex = 0;

  trackEl.replaceChildren();
  thumbsEl.replaceChildren();

  currentItems.forEach((cert, idx) => {
    const slide = document.createElement("article");
    slide.className = "carousel-slide";
    slide.setAttribute("aria-roledescription", "diapositiva");
    slide.setAttribute("aria-label", `${idx + 1} de ${currentItems.length}: ${cert.title}`);

    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "cert-preview-btn";
    previewBtn.setAttribute("aria-label", `Ampliar certificado: ${cert.title}`);
    previewBtn.addEventListener("click", () => openDialog(cert));

    const img = document.createElement("img");
    img.className = "cert-thumb";
    img.src = cert.preview;
    img.alt = `Vista previa del certificado ${cert.title}`;
    img.width = 1650;
    img.height = 1275;
    img.decoding = "async";

    const overlay = document.createElement("span");
    overlay.className = "preview-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
      <span class="preview-pill">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.3-4.3"/>
          <path d="M11 8v6"/>
          <path d="M8 11h6"/>
        </svg>
        Ampliar
      </span>
    `;

    previewBtn.append(img, overlay);

    const body = document.createElement("div");
    body.className = "cert-body";

    const issuerRow = document.createElement("div");
    issuerRow.className = "cert-issuer-row";

    const issuer = document.createElement("span");
    issuer.className = "cert-issuer";
    issuer.textContent = cert.issuer;
    issuerRow.appendChild(issuer);

    if (cert.code) {
      const badge = document.createElement("span");
      badge.className = "cert-badge";
      badge.innerHTML = `
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
        Verificable
      `;
      issuerRow.appendChild(badge);
    }

    const title = document.createElement("h2");
    title.className = "cert-title";
    title.textContent = cert.title;

    const facts = document.createElement("dl");
    facts.className = "cert-facts";
    facts.appendChild(createFactRow("Programa", cert.program));
    facts.appendChild(createFactRow("Sede / Centro", cert.location));
    if (cert.date) {
      facts.appendChild(createFactRow("Fecha", cert.date));
    }
    if (cert.credits) {
      facts.appendChild(createFactRow("Créditos", cert.credits));
    }
    if (cert.code) {
      facts.appendChild(createFactRow("Código", cert.code, true));
    }

    const actions = document.createElement("div");
    actions.className = "cert-actions";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-secondary";
    viewBtn.innerHTML = `
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
      <span>Ampliar vista</span>
    `;
    viewBtn.addEventListener("click", () => openDialog(cert));

    const downloadLink = document.createElement("a");
    downloadLink.className = "btn btn-primary";
    downloadLink.href = cert.pdf;
    downloadLink.setAttribute("download", "");
    downloadLink.innerHTML = `
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" x2="12" y1="15" y2="3"/>
      </svg>
      <span>Descargar PDF</span>
    `;

    actions.append(viewBtn, downloadLink);
    body.append(issuerRow, title, facts, actions);
    slide.append(previewBtn, body);
    trackEl.appendChild(slide);

    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = "thumb-btn";
    thumbBtn.setAttribute("role", "tab");
    thumbBtn.setAttribute("aria-selected", String(idx === 0));
    thumbBtn.addEventListener("click", () => goToSlide(idx));

    const miniImg = document.createElement("img");
    miniImg.className = "thumb-mini";
    miniImg.src = cert.preview;
    miniImg.alt = "";
    miniImg.width = 1650;
    miniImg.height = 1275;

    const thumbLabel = document.createElement("span");
    thumbLabel.className = "thumb-label";
    thumbLabel.textContent = cert.shortTitle;

    thumbBtn.append(miniImg, thumbLabel);
    thumbsEl.appendChild(thumbBtn);
  });

  trackEl.scrollTo({ left: 0, behavior: "auto" });
  updateCarouselUI();
}

function openDialog(cert) {
  dialogTitleEl.textContent = cert.title;
  dialogIssuerEl.textContent = `${cert.issuer} · ${cert.program}`;
  dialogImgEl.src = cert.preview;
  dialogImgEl.alt = `Certificado completo: ${cert.title}`;
  dialogDownloadEl.href = cert.pdf;

  dialogDetailsEl.replaceChildren();
  const detailItems = [
    ["Sede / Centro", cert.location],
    ["Acreditación", cert.accreditation]
  ];
  if (cert.date) detailItems.push(["Fecha de aprobación", cert.date]);
  if (cert.credits) detailItems.push(["Educación continua", cert.credits]);
  if (cert.code) detailItems.push(["Código de autenticidad", cert.code, true]);

  for (const [label, value, isMono] of detailItems) {
    const item = document.createElement("div");
    item.className = "dialog-detail-item";
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    if (isMono) dd.className = "is-mono";
    item.append(dt, dd);
    dialogDetailsEl.appendChild(item);
  }

  activeCode = cert.code;
  copyLabelEl.textContent = "Copiar código";
  dialogCopyBtn.classList.toggle("is-hidden", !cert.code);

  if (typeof dialogEl.showModal === "function") {
    dialogEl.showModal();
  }
}

prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

trackEl.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToSlide(currentIndex - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    goToSlide(currentIndex + 1);
  }
});

trackEl.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const width = trackEl.clientWidth;
    if (width > 0) {
      const nextIdx = Math.round(trackEl.scrollLeft / width);
      if (nextIdx !== currentIndex && nextIdx >= 0 && nextIdx < currentItems.length) {
        currentIndex = nextIdx;
        updateCarouselUI();
      }
    }
    scrollTicking = false;
  });
}, { passive: true });

dialogCloseBtn.addEventListener("click", () => {
  dialogEl.close();
});

dialogEl.addEventListener("click", (event) => {
  if (event.target === dialogEl) {
    dialogEl.close();
  }
});

dialogCopyBtn.addEventListener("click", async () => {
  if (!activeCode) return;
  try {
    await navigator.clipboard.writeText(activeCode);
    copyLabelEl.textContent = "Código copiado";
    setTimeout(() => {
      copyLabelEl.textContent = "Copiar código";
    }, 2000);
  } catch {
    copyLabelEl.textContent = activeCode;
  }
});

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    for (const other of filterButtons) {
      const isSelected = other === btn;
      other.classList.toggle("is-active", isSelected);
      other.setAttribute("aria-selected", String(isSelected));
    }
    renderCertificates(btn.dataset.filter);
  });
}

printBtn.addEventListener("click", () => {
  window.print();
});

renderCertificates("all");
