document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  const openBtn = document.querySelector(".menu-toggle");
  const closeBtn = document.querySelector(".close-btn");

  const openSidebar = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.add("open");
    overlay.classList.add("open");
  };

  const closeSidebar = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
  };

  if (openBtn) openBtn.addEventListener("click", openSidebar);
  if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
  if (overlay) overlay.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });

  const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

  const computeSplitTotals = (billAmount, tipPercent, peopleCount, roundUpTotal) => {
    let tipAmount = billAmount * (tipPercent / 100);
    let totalBill = billAmount + tipAmount;

    if (roundUpTotal) {
      totalBill = Math.ceil(totalBill);
      tipAmount = totalBill - billAmount;
    }

    const perPersonAmount = totalBill / peopleCount;
    return {
      tipAmount,
      totalBill,
      perPersonAmount
    };
  };

  const calculateBtn = document.getElementById("calculate-btn");
  if (calculateBtn) {
    const peopleCountEl = document.getElementById("people-count");
    const decreaseBtn = document.getElementById("decrease-people");
    const increaseBtn = document.getElementById("increase-people");
    const roundUpCheckbox = document.getElementById("round-up");
    const resetBtn = document.getElementById("reset-calc");
    const errorBox = document.getElementById("error-message");
    const resultsContainer = document.getElementById("results-output");

    let peopleCount = 1;

    const renderSummaryList = (summaryRows) => {
      if (!resultsContainer) return;
      resultsContainer.textContent = "";

      const listEl = document.createElement("ul");
      listEl.className = "summary-list";

      // J4: Loop building output list items
      for (const row of summaryRows) {
        const itemEl = document.createElement("li");
        itemEl.className = "summary-item";
        itemEl.textContent = `${row.label}: ${row.value}`;
        listEl.appendChild(itemEl);
      }

      resultsContainer.appendChild(listEl);
    };

    calculateBtn.addEventListener("click", () => {
      const billField = document.getElementById("bill-amount");
      const tipField = document.getElementById("tip-percent");
      if (!billField || !tipField) return;

      const rawBillText = billField.value.trim();
      const billValue = Number(billField.value);
      const tipValue = Number(tipField.value);
      const peopleValue = Number(peopleCountEl ? peopleCountEl.textContent : peopleCount);
      const isRounded = Boolean(roundUpCheckbox && roundUpCheckbox.checked);

      if (rawBillText === "" || Number.isNaN(billValue) || billValue <= 0 || Number.isNaN(tipValue)) {
        if (errorBox) {
          errorBox.textContent = "Please enter a valid bill subtotal greater than $0.00.";
        }
        billField.classList.add("input-error");
        if (resultsContainer) {
          resultsContainer.textContent = "";
        }
        return;
      }

      if (errorBox) {
        errorBox.textContent = "";
      }
      billField.classList.remove("input-error");

      // J2: Arithmetic operators (*, +, /)
      const totals = computeSplitTotals(billValue, tipValue, peopleValue, isRounded);

      // J3: Second condition based on <select> tip choice
      let serviceNote = "Standard tip selected.";
      if (tipValue >= 20) {
        serviceNote = "Generous 20% tip applied.";
      } else if (tipValue === 10) {
        serviceNote = "Budget 10% tip applied.";
      }

      const rows = [
        { label: "Tip Amount", value: formatCurrency(totals.tipAmount) },
        { label: "Total Bill", value: formatCurrency(totals.totalBill) },
        { label: "Each Person Pays", value: formatCurrency(totals.perPersonAmount) },
        { label: "Tip Note", value: serviceNote }
      ];

      renderSummaryList(rows);
    });

    if (decreaseBtn && peopleCountEl) {
      decreaseBtn.addEventListener("click", () => {
        if (peopleCount > 1) {
          peopleCount -= 1;
          peopleCountEl.textContent = String(peopleCount);
        }
      });
    }

    if (increaseBtn && peopleCountEl) {
      increaseBtn.addEventListener("click", () => {
        peopleCount += 1;
        peopleCountEl.textContent = String(peopleCount);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const billField = document.getElementById("bill-amount");
        const tipField = document.getElementById("tip-percent");
        if (billField) {
          billField.value = "";
          billField.classList.remove("input-error");
        }
        if (tipField) {
          tipField.value = "18";
        }
        if (roundUpCheckbox) {
          roundUpCheckbox.checked = false;
        }
        peopleCount = 1;
        if (peopleCountEl) {
          peopleCountEl.textContent = "1";
        }
        if (errorBox) {
          errorBox.textContent = "";
        }
        if (resultsContainer) {
          resultsContainer.textContent = "";
        }
      });
    }
  }
});
