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

  // Bill & Tip Calculator 
  const billInput = document.getElementById("bill-amount");
  const tipSelect = document.getElementById("tip-percent");
  const calculateBtn = document.getElementById("calculate-btn");

  if (billInput && tipSelect && calculateBtn) {
    const peopleCountEl = document.getElementById("people-count");
    const decreaseBtn = document.getElementById("decrease-people");
    const increaseBtn = document.getElementById("increase-people");
    const roundUpCheckbox = document.getElementById("round-up");
    const resetBtn = document.getElementById("reset-calc");

    const tipDisplay = document.getElementById("tip-display");
    const totalDisplay = document.getElementById("total-display");
    const perPersonDisplay = document.getElementById("per-person-display");
    const perPersonTip = document.getElementById("per-person-tip");

    let people = 1;

    const formatMoney = (num) => `$${num.toFixed(2)}`;

    const calculate = () => {
      const bill = Math.max(0, parseFloat(billInput.value) || 0);
      const selectedTip = Math.max(0, parseFloat(tipSelect.value) || 0);
      let tipAmount = bill * (selectedTip / 100);
      let total = bill + tipAmount;

      if (roundUpCheckbox && roundUpCheckbox.checked && total > 0) {
        total = Math.ceil(total);
        tipAmount = total - bill;
      }

      const perPerson = total / people;
      const tipPerPerson = tipAmount / people;

      tipDisplay.textContent = formatMoney(tipAmount);
      totalDisplay.textContent = formatMoney(total);
      perPersonDisplay.textContent = formatMoney(perPerson);
      perPersonTip.textContent = `Includes ${formatMoney(tipPerPerson)} tip`;
    };

    calculateBtn.addEventListener("click", calculate);
    tipSelect.addEventListener("change", calculate);
    billInput.addEventListener("input", calculate);
    if (roundUpCheckbox) roundUpCheckbox.addEventListener("change", calculate);

    if (decreaseBtn) {
      decreaseBtn.addEventListener("click", () => {
        if (people > 1) {
          people--;
          peopleCountEl.textContent = people;
          calculate();
        }
      });
    }

    if (increaseBtn) {
      increaseBtn.addEventListener("click", () => {
        people++;
        peopleCountEl.textContent = people;
        calculate();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        billInput.value = "";
        tipSelect.value = "18";
        if (roundUpCheckbox) roundUpCheckbox.checked = false;
        people = 1;
        peopleCountEl.textContent = "1";
        calculate();
      });
    }
  }
});