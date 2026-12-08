// إعدادات المتجر والرابط على VortexHost
const SITE_NAME = "VortexHost";
const VORTEXHOST_SLUG = "vortexhost";
const VORTEXHOST_URL = "https://vortexhost.pages.dev";

// اختياري: ضع رابط Discord Webhook هنا لإرسال الطلبات مباشرة إلى روم الديسكورد
const DISCORD_WEBHOOK_URL = "";

const CATEGORIES = [
  {
    id: "fivem",
    title: "فايف إم (FiveM)",
    badge: "أداء عالٍ ومستقر",
    desc: "خوادم مخصصة لتشغيل سيرفرات FiveM بسلاسة، حماية عالية، واستجابة منخفضة.",
    img: "https://img.utdstc.com/icon/bcb/fc5/bcbfc5ae3d074d8734b9f51e64f7e95d4325485e0c51661dcf3167e45d768a8d:600",
    plans: [
      { name: "FiveM Starter", usd: 14, sar: 53, specs: ["4 vCPU", "8 GB RAM", "100 GB NVMe", "حماية DDoS"] },
      { name: "FiveM Pro", usd: 26, sar: 98, specs: ["6 vCPU", "16 GB RAM", "180 GB NVMe", "حماية DDoS + نسخ احتياطي"] },
      { name: "FiveM Ultra", usd: 45, sar: 169, specs: ["10 vCPU", "32 GB RAM", "300 GB NVMe", "أداء قصوى + دعم فوري"] }
    ]
  },
  {
    id: "assettocorsa",
    title: "أسيتو كورسا (Assetto Corsa)",
    badge: "سباقات بدون تقطيع",
    desc: "خوادم مخصصة لسباقات Assetto Corsa والـ Mods وحزم السيارات والحلبات.",
    img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
    plans: [
      { name: "AC Track", usd: 10, sar: 38, specs: ["2 vCPU", "6 GB RAM", "80 GB NVMe", "اتصال سريع"] },
      { name: "AC Drift & Race", usd: 18, sar: 68, specs: ["4 vCPU", "12 GB RAM", "140 GB NVMe", "إدارة سهلة للـ Mods"] }
    ]
  },
  {
    id: "minecraft",
    title: "ماين كرافت (Minecraft)",
    badge: "إضافات ومودات",
    desc: "خوادم سحابية جاهزة لتشغيل خوادم Minecraft والإضافات والـ Plugins باستقرار تام.",
    img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
    plans: [
      { name: "MC Lite", usd: 7, sar: 26, specs: ["2 vCPU", "4 GB RAM", "60 GB NVMe", "تشغيل سريع"] },
      { name: "MC Network", usd: 15, sar: 56, specs: ["4 vCPU", "10 GB RAM", "120 GB NVMe", "دعم مودات وإضافات"] }
    ]
  },
  {
    id: "protected",
    title: "الخوادم المحمية (Protected VPS)",
    badge: "حماية وأمان",
    desc: "خوادم سحابية محمية للمشاريع الحساسة، البوتات، ولوحات الإدارة والتطوير.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    plans: [
      { name: "Shield VPS 1", usd: 9, sar: 34, specs: ["2 vCPU", "4 GB RAM", "80 GB NVMe", "جدار حماية متقدم"] },
      { name: "Shield VPS 2", usd: 19, sar: 71, specs: ["4 vCPU", "8 GB RAM", "160 GB NVMe", "حماية معززة + استقرار عالٍ"] }
    ]
  }
];

let sar = false;

function getActiveUrl() {
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    return window.location.href.split("?")[0];
  }
  return VORTEXHOST_URL;
}

function applyBrand() {
  const activeUrl = getActiveUrl();
  document.title = `${SITE_NAME} | الخوادم السحابية`;
  document.getElementById("brandHeader").textContent = `🧊 ${SITE_NAME}`;
  document.getElementById("domainPill").textContent = `${VORTEXHOST_SLUG} • ${activeUrl}`;
  document.getElementById("heroDesc").textContent = `حلول سحابية سريعة ومستقرة في ${SITE_NAME} لخدمة أصحاب السيرفرات والمشاريع.`;
  document.getElementById("orderTitle").textContent = `إرسال طلب خطة — ${SITE_NAME}`;
  document.getElementById("orderNote").textContent = `يتم تجهيز الطلب ونسخه تلقائياً للحافظة، وإرساله مباشرة إلى ديسكورد عند ضبط رابط Webhook.`;
  document.getElementById("footerText").textContent = `${SITE_NAME} (${VORTEXHOST_SLUG}) • جميع الحقوق محفوظة © 2026`;
}

async function copySiteUrl() {
  const urlToCopy = getActiveUrl();
  const msg = document.getElementById("msg");
  try {
    await navigator.clipboard.writeText(urlToCopy);
    msg.style.color = "var(--ok)";
    msg.textContent = `تم نسخ رابط ${SITE_NAME}: ${urlToCopy}`;
  } catch (_) {
    msg.style.color = "var(--ok)";
    msg.textContent = `رابط ${SITE_NAME}: ${urlToCopy}`;
  }
}

function renderShowcase() {
  const sc = document.getElementById("showcaseGrid");
  const featured = CATEGORIES.slice(0, 3);
  sc.innerHTML = featured.map(c => `
    <div class="tile" style="background-image: url('${c.img}')">
      <div class="tile-row">
        <span class="tile-title">${c.title.split(" (")[0]}</span>
        <a href="#cat-${c.id}" class="btn btn-p" onclick="filterCat('${c.id}')">تصفح الخطط</a>
      </div>
    </div>
  `).join("");
}

function renderCats() {
  const box = document.getElementById("catsContainer");
  box.innerHTML = CATEGORIES.map(c => `
    <div class="cat" id="cat-${c.id}" data-cat="${c.id}">
      <div class="cat-top">
        <div><h3>${c.title}</h3><p>${c.desc}</p></div>
        <span class="btn btn-d">${c.badge}</span>
      </div>
      <div class="grid">
        ${c.plans.map(p => `
          <div class="card">
            <div>
              <div class="plan-name">${p.name}</div>
              <div class="price">${sar ? p.sar + " ريال" : "$" + p.usd} <span>/ شهرياً</span></div>
              <ul class="specs">${p.specs.map(s => `<li>${s}</li>`).join("")}</ul>
            </div>
            <button class="btn btn-p" onclick="pickPlan('${c.title}', '${p.name}')">اختيار الخطة</button>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function toggleCurr() {
  sar = !sar;
  document.getElementById("currBtn").textContent = sar ? "SAR (ريال)" : "USD ($)";
  renderCats();
}

function filterCat(id, el) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  if (el) el.classList.add("active");
  else {
    const m = document.querySelector(`.tab[data-f="${id}"]`);
    if (m) m.classList.add("active");
  }
  document.querySelectorAll(".cat").forEach(box => {
    box.style.display = (id === "all" || box.dataset.cat === id) ? "block" : "none";
  });
}

function pickPlan(cat, plan) {
  document.getElementById("uCat").value = cat;
  document.getElementById("uPlan").value = plan;
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

function reqText() {
  return `طلب جديد — ${SITE_NAME} (${VORTEXHOST_SLUG}):
• الاسم: ${document.getElementById("uName").value}
• القسم: ${document.getElementById("uCat").value}
• الخطة: ${document.getElementById("uPlan").value}
• الدفع: ${document.getElementById("uPay").value}
• الرابط: ${getActiveUrl()}`;
}

function copyReq() {
  navigator.clipboard.writeText(reqText()).then(() => {
    const msg = document.getElementById("msg");
    msg.style.color = "var(--ok)";
    msg.textContent = "تم نسخ تفاصيل الطلب!";
  });
}

async function submitOrder(e) {
  e.preventDefault();
  const msg = document.getElementById("msg");
  const btn = document.getElementById("submitBtn");
  btn.disabled = true;
  msg.style.color = "var(--muted)";
  msg.textContent = "جاري تجهيز الطلب...";

  const text = reqText();

  if (DISCORD_WEBHOOK_URL) {
    try {
      const res = await fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text })
      });
      if (res.ok) {
        msg.style.color = "var(--ok)";
        msg.textContent = "تم إرسال طلبك بنجاح إلى ديسكورد!";
        document.getElementById("orderForm").reset();
        btn.disabled = false;
        return;
      }
    } catch (_) {}
  }

  try {
    await navigator.clipboard.writeText(text);
    msg.style.color = "var(--ok)";
    msg.textContent = `تم تجهيز طلبك ونسخه تلقائياً للحافظة:

${text}`;
  } catch (_) {
    msg.style.color = "var(--ok)";
    msg.textContent = `تم تجهيز طلبك:

${text}`;
  }
  btn.disabled = false;
}

applyBrand();
renderShowcase();
renderCats();
