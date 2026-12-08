// إعدادات المتجر والرابط على VortexHost
const SITE_NAME = "VortexHost";
const VORTEXHOST_SLUG = "vortexhost";
const VORTEXHOST_URL = "https://vortexhost.pages.dev";

// رابط Discord Webhook الخاص بروم #الطلبات
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1579893015609344010/z7HviQ8RwPUIcMGZGTsKt3tGoaSEP8ktOwNYuf9SU1bPQCdfjt3yo9Ht-QApO6q1X4x1";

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

function setTextById(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function applyBrand() {
  const activeUrl = getActiveUrl();
  document.title = `${SITE_NAME} | الخوادم السحابية`;
  setTextById("brandHeader", `🧊 ${SITE_NAME}`);
  setTextById("domainPill", `${VORTEXHOST_SLUG} • ${activeUrl}`);
  setTextById("heroDesc", `حلول سحابية سريعة ومستقرة في ${SITE_NAME} لخدمة أصحاب السيرفرات والمشاريع.`);
  setTextById("orderTitle", `إرسال طلب خطة — ${SITE_NAME}`);
  setTextById("orderNote", `أدخل اسم الشخص ليتم إرسال الطلب تلقائياً إلى روم الطلبات في ديسكورد.`);
  setTextById("footerText", `${SITE_NAME} (${VORTEXHOST_SLUG}) • جميع الحقوق محفوظة © 2026`);
}

function getMsgEl() {
  let msg = document.getElementById("msg");
  if (!msg) {
    const form = document.getElementById("orderForm") || document.querySelector("form");
    if (form) {
      msg = document.createElement("div");
      msg.id = "msg";
      msg.style.marginTop = "10px";
      msg.style.whiteSpace = "pre-line";
      msg.style.fontWeight = "600";
      form.appendChild(msg);
    }
  }
  if (msg) msg.style.whiteSpace = "pre-line";
  return msg;
}

async function copySiteUrl() {
  const urlToCopy = getActiveUrl();
  const msg = getMsgEl();
  try {
    await navigator.clipboard.writeText(urlToCopy);
    if (msg) {
      msg.style.color = "var(--ok, #22c55e)";
      msg.textContent = `تم نسخ رابط ${SITE_NAME}: ${urlToCopy}`;
    }
  } catch (_) {
    if (msg) {
      msg.style.color = "var(--ok, #22c55e)";
      msg.textContent = `رابط ${SITE_NAME}: ${urlToCopy}`;
    }
  }
}

function renderShowcase() {
  const sc = document.getElementById("showcaseGrid");
  if (!sc) return;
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
  if (!box) return;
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
  setTextById("currBtn", sar ? "SAR (ريال)" : "USD ($)");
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
  const catInput = document.getElementById("uCat");
  const planInput = document.getElementById("uPlan");
  const orderBox = document.getElementById("order") || document.getElementById("orderForm");
  if (catInput) catInput.value = cat;
  if (planInput) planInput.value = plan;
  if (orderBox) orderBox.scrollIntoView({ behavior: "smooth" });
}

function findFieldValue(ids, indexFallback) {
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && typeof el.value === "string" && el.value.trim()) {
      return el.value.trim();
    }
  }
  const form = document.getElementById("orderForm") || document.querySelector("form");
  if (form) {
    const fields = form.querySelectorAll("input, select, textarea");
    if (fields[indexFallback] && typeof fields[indexFallback].value === "string") {
      return fields[indexFallback].value.trim();
    }
  }
  return "";
}

function getOrderDetails() {
  return {
    personName: findFieldValue(["uName", "name", "clientName", "customerName"], 0),
    category: findFieldValue(["uCat", "category", "cat"], 1) || "غير محدد",
    plan: findFieldValue(["uPlan", "plan"], 2) || "غير محدد",
    payment: findFieldValue(["uPay", "payment", "pay"], 3) || "غير محدد",
    siteUrl: getActiveUrl()
  };
}

function reqText() {
  const d = getOrderDetails();
  return `طلب جديد — ${SITE_NAME} (${VORTEXHOST_SLUG}):\n• اسم الشخص: ${d.personName}\n• القسم: ${d.category}\n• الخطة: ${d.plan}\n• الدفع: ${d.payment}\n• الرابط: ${d.siteUrl}`;
}

function buildDiscordPayload() {
  const d = getOrderDetails();
  return {
    username: `${SITE_NAME} Orders`,
    content: `طلب جديد من **${d.personName}**`,
    embeds: [
      {
        title: `🧊 طلب خطة جديد — ${SITE_NAME}`,
        color: 2450155,
        fields: [
          { name: "اسم الشخص", value: d.personName, inline: true },
          { name: "طريقة الدفع", value: d.payment, inline: true },
          { name: "القسم", value: d.category, inline: false },
          { name: "الخطة المطلوبة", value: d.plan, inline: false },
          { name: "رابط الموقع", value: d.siteUrl, inline: false }
        ],
        timestamp: new Date().toISOString()
      }
    ]
  };
}

function copyReq() {
  const msg = getMsgEl();
  navigator.clipboard.writeText(reqText()).then(() => {
    if (msg) {
      msg.style.color = "var(--ok, #22c55e)";
      msg.textContent = "تم نسخ تفاصيل الطلب!";
    }
  }).catch(() => {});
}

async function sendToDiscordWebhook(payload) {
  // محاولة 1: إرسال JSON قياسي وقراءة الاستجابة
  try {
    const res = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      return { ok: true, mode: "json" };
    }
    throw new Error(`HTTP_${res.status}`);
  } catch (err) {
    // محاولة 2: إرسال عبر FormData لتجاوز قيود preflight في بعض المتصفحات
    try {
      const formData = new FormData();
      formData.append("payload_json", JSON.stringify(payload));
      await fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData
      });
      return { ok: true, mode: "formdata-nocors" };
    } catch (_) {
      return { ok: false, error: err };
    }
  }
}

async function submitOrder(e) {
  if (e && typeof e.preventDefault === "function") {
    e.preventDefault();
  }
  if (e && typeof e.stopPropagation === "function") {
    e.stopPropagation();
  }

  const msg = getMsgEl();
  const form = document.getElementById("orderForm") || (e && e.target && e.target.closest("form")) || document.querySelector("form");
  const btn = document.getElementById("submitBtn") || (form ? form.querySelector("button[type='submit'], button") : null);
  const d = getOrderDetails();

  if (!d.personName) {
    if (msg) {
      msg.style.color = "var(--err, #ef4444)";
      msg.textContent = "يرجى إدخال اسم الشخص قبل تأكيد الطلب.";
    }
    return false;
  }

  if (btn) btn.disabled = true;
  if (msg) {
    msg.style.color = "var(--muted, #94a3b8)";
    msg.textContent = "جاري إرسال الطلب تلقائياً إلى روم الطلبات في ديسكورد...";
  }

  const plainText = reqText();
  const sendResult = await sendToDiscordWebhook(buildDiscordPayload());

  if (sendResult.ok) {
    if (msg) {
      msg.style.color = "var(--ok, #22c55e)";
      msg.textContent = `تم إرسال طلب (${d.personName}) تلقائياً إلى روم الطلبات في ديسكورد!`;
    }
    if (form && typeof form.reset === "function") {
      form.reset();
    }
  } else {
    try {
      await navigator.clipboard.writeText(plainText);
    } catch (_) {}
    if (msg) {
      msg.style.color = "var(--err, #ef4444)";
      msg.textContent = `تعذر الإرسال التلقائي إلى ديسكورد، وتم نسخ الطلب للحافظة:\n\n${plainText}`;
    }
  }

  if (btn) btn.disabled = false;
  return false;
}

function bindOrderEvents() {
  const form = document.getElementById("orderForm") || document.querySelector("form");
  if (form && !form.dataset.vhBound) {
    form.dataset.vhBound = "1";
    form.addEventListener("submit", submitOrder, true);
  }

  const submitBtn = document.getElementById("submitBtn") || (form ? form.querySelector("button[type='submit']") : null);
  if (submitBtn && !submitBtn.dataset.vhBtnBound) {
    submitBtn.dataset.vhBtnBound = "1";
    submitBtn.addEventListener("click", (ev) => {
      if (submitBtn.type !== "submit") {
        ev.preventDefault();
        submitOrder(ev);
      }
    });
  }
}

function initStore() {
  applyBrand();
  renderShowcase();
  renderCats();
  bindOrderEvents();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initStore);
} else {
  initStore();
}
