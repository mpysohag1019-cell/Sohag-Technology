// SOHAG TECHNOLOGY — Google Drive folder + Google Sheets link directory (no Firebase)
// Owner: publish a Google Sheet as CSV and paste its URL below.
const DRIVE_FOLDER_ID = "1xSqi_hD03zYPRM3qU-QBEeODFp3LCqDC";
const DRIVE_LINKS_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR73nfVd8TxNeTZuTn-iJcoC9JwWOU5TG0fcY0Qi19V6As_cSTTg2YllAaibAJycGfVy6CrwVZOQOVv/pub?gid=1746299418&single=true&output=csv";

const status = document.getElementById("status");
const frame = document.getElementById("driveFrame");
const openLink = document.getElementById("driveOpen");
const linkStatus = document.getElementById("linkStatus");
const linkGrid = document.getElementById("linkGrid");
const linkSearch = document.getElementById("linkSearch");
document.getElementById("year").textContent = new Date().getFullYear();

if (DRIVE_FOLDER_ID && !DRIVE_FOLDER_ID.startsWith("PASTE_")) {
  const folderUrl = `https://drive.google.com/drive/folders/${encodeURIComponent(DRIVE_FOLDER_ID)}`;
  frame.src = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(DRIVE_FOLDER_ID)}#list`;
  openLink.href = folderUrl;
  status.textContent = "Google Drive ফোল্ডার লোড হচ্ছে। ফোল্ডারে নতুন ফাইল যোগ করলে এখানে আপডেট হবে।";
} else {
  frame.hidden = true;
  openLink.hidden = true;
  status.textContent = "app.js ফাইলে Google Drive Folder ID বসাতে হবে।";
}

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (ch === '"' && quoted && next === '"') { cell += '"'; i++; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === ',' && !quoted) { row.push(cell); cell = ""; }
    else if ((ch === '\n' || ch === '\r') && !quoted) {
      if (ch === '\r' && next === '\n') i++;
      row.push(cell); if (row.some(v => v.trim())) rows.push(row);
      row = []; cell = "";
    } else cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  if (!rows.length) return [];
  const headers = rows.shift().map(h => h.trim().toLowerCase());
  return rows.map(r => Object.fromEntries(headers.map((h, i) => [h, (r[i] || "").trim()])));
}

function safeHttpUrl(value) {
  try { const u = new URL(value); return ["http:", "https:"].includes(u.protocol) ? u.href : ""; }
  catch { return ""; }
}

function renderLinks(items) {
  const term = linkSearch.value.trim().toLowerCase();
  const filtered = items.filter(item => [item.category, item.title, item.description, item.url].join(" ").toLowerCase().includes(term));
  linkGrid.replaceChildren();
  if (!filtered.length) {
    linkGrid.innerHTML = '<p class="status">কোনো লিংক পাওয়া যায়নি। Google Sheet-এ নতুন সারি যোগ করে কিছুক্ষণ পর আবার দেখুন।</p>';
    return;
  }
  filtered.forEach(item => {
    const url = safeHttpUrl(item.url);
    if (!url || !item.title) return;
    const card = document.createElement("article"); card.className = "resource-card";
    const category = document.createElement("span"); category.className = "resource-category"; category.textContent = item.category || "Resource";
    const title = document.createElement("h3"); title.textContent = item.title;
    const desc = document.createElement("p"); desc.textContent = item.description || "লিংকটি খুলতে নিচের বাটনে ক্লিক করুন।";
    const a = document.createElement("a"); a.className = "btn btn-yellow"; a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "লিংক খুলুন ↗";
    card.append(category, title, desc, a); linkGrid.append(card);
  });
}

let allLinks = [];
linkSearch.addEventListener("input", () => renderLinks(allLinks));
async function loadLinks() {
  if (!DRIVE_LINKS_CSV_URL || DRIVE_LINKS_CSV_URL.startsWith("PASTE_")) {
    linkStatus.textContent = "লিংক তালিকা চালু করতে Google Sheet প্রকাশ করে তার CSV URL app.js-এ বসান। নির্দেশনা README-BN.txt-এ আছে।";
    return;
  }
  try {
    const response = await fetch(DRIVE_LINKS_CSV_URL, { cache: "no-store" });
    if (!response.ok) throw new Error("Sheet fetch failed");
    allLinks = parseCSV(await response.text());
    renderLinks(allLinks);
    linkStatus.textContent = `মোট ${allLinks.length}টি লিংক লোড হয়েছে। Google Sheet-এ পরিবর্তন করলে ওয়েবসাইটে স্বয়ংক্রিয়ভাবে আপডেট হবে।`;
  } catch (error) {
    linkStatus.textContent = "লিংক লোড হয়নি। Google Sheet-এর Published to web CSV URL ও প্রকাশের অনুমতি পরীক্ষা করুন।";
  }
}
loadLinks();
