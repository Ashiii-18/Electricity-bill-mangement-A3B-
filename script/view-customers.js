const api = "http://localhost:5500";

function getCustomers() {
  fetch(`${api}/customers`)
    .then(res => res.json())
    .then(data => renderCustomers(data));
}

function deleteCustomer(id) {
  fetch(`${api}/delete/${id}`, { method: "DELETE" })
    .then(res => res.text())
    .then(() => getCustomers());
}

function generatePDF(customer) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Bill header
  doc.setFontSize(18);
  doc.text("A3B ELECTRICITY", 75, 20);

  doc.setFontSize(14);
  doc.text("Electricity Bill - Detailed Statement", 60, 30);
  doc.setLineWidth(0.5);
  doc.line(20, 35, 190, 35);

  // Customer Details
  doc.setFontSize(12);
  let y = 45;
  doc.text(`Bill No: ${customer.id}`, 20, y);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, y);

  y += 10;
  doc.text(`Customer Name: ${customer.name}`, 20, y);
  y += 10;
  doc.text(`Email: ${customer.email}`, 20, y);
  y += 10;
  doc.text(`Address: ${customer.address}`, 20, y);
  y += 10;
  doc.text(`Units Consumed: ${customer.units_consumed} units`, 20, y);

  // Tariff Details
  y += 15;
  doc.setFontSize(14);
  doc.text("Tariff Details:", 20, y);

  y += 10;
  doc.setFontSize(12);
  doc.text("Rate per Unit: ₹7.50", 20, y);
  y += 10;
  const energyCharge = (customer.units_consumed * 7.5).toFixed(2);
  doc.text(`Energy Charges: ₹${energyCharge}`, 20, y);

  y += 10;
  const fixedCharge = 50.00;
  doc.text(`Fixed Charges: ₹${fixedCharge.toFixed(2)}`, 20, y);

  y += 10;
  const tax = 0.18 * (parseFloat(energyCharge) + fixedCharge);
  doc.text(`Tax (18%): ₹${tax.toFixed(2)}`, 20, y);

  y += 10;
  const total = (parseFloat(energyCharge) + fixedCharge + tax).toFixed(2);
  doc.text(`Total Bill Amount: ₹${total}`, 20, y);

  // Footer
  y += 20;
  doc.setFontSize(10);
  doc.text("Thank you for using A3B ELECTRICITY. Please pay your bill on time.", 20, y);

  doc.save(`Bill_${customer.name}.pdf`);
}

function renderCustomers(customers) {
  const list = customers.map(c => `
    <div class="customer-item">
      <span>${c.name} | ₹${c.bill_amount.toFixed(2)} | ${c.units_consumed} Units</span>
      <div>
        <button onclick='generatePDF(${JSON.stringify(c)})'>PDF</button>
        <button class="delete-btn" onclick="deleteCustomer(${c.id})">Delete</button>
      </div>
    </div>
  `).join("");
  document.getElementById("customerList").innerHTML = list;
}

getCustomers();