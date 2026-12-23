const STORAGE_KEY = "moneyTrackTransactions";
const THEME_KEY = "moneyTrackTheme";

const form = document.querySelector("#transactionForm");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const transactionList = document.querySelector("#transactionList");
const filterType = document.querySelector("#filterType");
const searchInput = document.querySelector("#searchInput");

let transactions = loadTransactions();

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Could not read saved transactions:", error);
    return [];
  }
}

function saveTransactions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    alert("Your browser could not save this transaction. Check your storage settings.");
    console.error("Could not save transactions:", error);
  }
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  }).format(value);
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
}

function updateSummary() {
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  document.querySelector("#totalIncome").textContent = formatCurrency(totalIncome);
  document.querySelector("#totalExpenses").textContent = formatCurrency(totalExpenses);
  document.querySelector("#balance").textContent = formatCurrency(totalIncome - totalExpenses);
  document.querySelector("#transactionCount").textContent =
    `${transactions.length} ${transactions.length === 1 ? "entry" : "entries"}`;
}

function renderTransactions() {
  const selectedType = filterType.value;
  const searchTerm = searchInput.value.trim().toLowerCase();

  const visibleTransactions = transactions
    .filter((item) => selectedType === "all" || item.type === selectedType)
    .filter((item) => `${item.description} ${item.category}`.toLowerCase().includes(searchTerm))
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);

  if (visibleTransactions.length === 0) {
    const hasTransactions = transactions.length > 0;
    transactionList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">▤</div>
        <h3>${hasTransactions ? "No matching transactions" : "No transactions yet"}</h3>
        <p>${hasTransactions ? "Try changing your filter or search." : "Add your first income or expense to see it here."}</p>
      </div>`;
    return;
  }

  transactionList.innerHTML = visibleTransactions.map((item) => `
    <article class="transaction-item">
      <div class="transaction-symbol ${item.type}">${item.type === "income" ? "↗" : "↘"}</div>
      <div class="transaction-info">
        <strong>${escapeHTML(item.description)}</strong>
        <span class="transaction-meta">${escapeHTML(item.category)} · ${formatDate(item.date)}</span>
      </div>
      <div class="transaction-right">
        <span class="transaction-amount ${item.type}">${item.type === "income" ? "+" : "−"}${formatCurrency(item.amount)}</span>
        <button class="delete-btn" type="button" data-id="${item.id}" aria-label="Delete ${escapeHTML(item.description)}">×</button>
      </div>
    </article>`).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((element) => element.textContent = "");
}

function validateForm() {
  clearErrors();
  let valid = true;
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);

  if (!description) {
    document.querySelector("#descriptionError").textContent = "Please enter a description.";
    valid = false;
  }
  if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
    document.querySelector("#amountError").textContent = "Enter an amount greater than zero.";
    valid = false;
  }
  if (!dateInput.value) {
    document.querySelector("#dateError").textContent = "Please choose a date.";
    valid = false;
  }
  return valid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  const transaction = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    description: descriptionInput.value.trim(),
    amount: Number(Number(amountInput.value).toFixed(2)),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value,
    createdAt: Date.now()
  };

  transactions.push(transaction);
  saveTransactions();
  updateSummary();
  renderTransactions();
  form.reset();
  dateInput.value = new Date().toISOString().split("T")[0];
  descriptionInput.focus();
});

transactionList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-btn");
  if (!deleteButton) return;

  transactions = transactions.filter((item) => item.id !== deleteButton.dataset.id);
  saveTransactions();
  updateSummary();
  renderTransactions();
});

filterType.addEventListener("change", renderTransactions);
searchInput.addEventListener("input", renderTransactions);

const themeToggle = document.querySelector("#themeToggle");
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.innerHTML = theme === "dark" ? "☀ <span>Light mode</span>" : "☾ <span>Dark mode</span>";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
applyTheme(localStorage.getItem(THEME_KEY) || "light");
themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
});

document.querySelector("#todayDate").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});
document.querySelector("#year").textContent = new Date().getFullYear();
dateInput.value = new Date().toISOString().split("T")[0];

updateSummary();
renderTransactions();
