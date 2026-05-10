const api = "http://localhost:5500";

function searchCustomers() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  fetch(`${api}/customers`)
    .then(res => res.json())
    .then(data => {
      const filtered = data.filter(c =>
        c.name.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query)
      );
      renderCustomers(filtered);
    });
}

function renderCustomers(customers) {
  const list = customers.map(c => `
    <div class="customer-item">
      <span>${c.name} | ₹${c.bill_amount.toFixed(2)} | ${c.units_consumed} Units</span>
    </div>
  `).join("");
  document.getElementById("customerList").innerHTML = list;
}