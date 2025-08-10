      let transactions = [];

      const form = document.getElementById('transaction-form');
      const amountInput = document.getElementById('amountInput');
      const dateInput = document.getElementById('dateInput');
      const transactionType = document.getElementById('transactionType');
      const tableBody = document.getElementById('table-body');
      const incomeSpan = document.querySelector('.income');
      const expenseSpan = document.querySelector('.expense');
      const balanceSpan = document.querySelector('.balance');

      function formatDate(dateStr) {
        const d = new Date(dateStr);
        if (isNaN(d)) return '';
        return d.toLocaleDateString('en-GB');
      }

      function updateSummary() {
        let income = 0, expense = 0;
        transactions.forEach(t => {
          if (t.type === 'income') income += t.amount;
          else expense += t.amount;
        });
        incomeSpan.textContent = income;
        expenseSpan.textContent = expense;
        balanceSpan.textContent = income - expense;
      }

      function renderTable() {
        tableBody.innerHTML = '';
        transactions.forEach((t, idx) => {
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td>${t.amount}</td>
            <td>${t.type.charAt(0).toUpperCase() + t.type.slice(1)}</td>
            <td>${formatDate(t.date)}</td>
            <td>
              <button class="btn btn-danger btn-sm delete-button" data-idx="${idx}">
                <img src="images/bin.png" alt="delete" width="20px" class="delete-icon">
              </button>
            </td>
          `;
          tableBody.appendChild(tr);
        });
      }

      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const amount = parseFloat(amountInput.value);
        const date = dateInput.value;
        const type = transactionType.value;
        if (!amount || !date || !type) return;
        transactions.push({ amount, date, type });
        updateSummary();
        renderTable();
        form.reset();
        transactionType.selectedIndex = 0;
      });

      tableBody.addEventListener('click', function(e) {
        if (e.target.closest('.delete-button')) {
          const idx = e.target.closest('.delete-button').dataset.idx;
          transactions.splice(idx, 1);
          updateSummary();
          renderTable();
        }
      });

      updateSummary();
      renderTable();