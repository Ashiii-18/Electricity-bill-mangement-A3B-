
const api = "http://localhost:5500";

function loadCustomer() {
  const id = document.getElementById("customerId").value;
  if (!id) {
    alert("Enter Customer ID");
    return;
  }

  fetch(`${api}/customers`)
    .then(res => res.json())
    .then(data => {
      const customer = data.find(c => c.id == id);
      if (!customer) {
        alert("Customer not found!");
        return;
      }

      document.getElementById("editForm").style.display = "block";
      document.getElementById("name").value = customer.name;
      document.getElementById("email").value = customer.email;
      document.getElementById("address").value = customer.address;
      document.getElementById("units").value = customer.units_consumed;
    });
}

function updateCustomer() {
  const id = document.getElementById("customerId").value;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;
  const units = document.getElementById("units").value;

  if (!name || !email || !address || !units) {
    alert("Please fill all fields.");
    return;
  }

  fetch(`${api}/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, address, units_consumed: units }),
  })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      document.getElementById("editForm").style.display = "none";
      document.getElementById("customerId").value = "";
    });
}

window.loadCustomer = loadCustomer;
window.updateCustomer = updateCustomer;
