const api = "http://localhost:5500";

function addCustomer() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;
  const units = document.getElementById("units").value;

  if (!name || !email || !address || !units) {
    alert("Please fill all fields.");
    return;
  }

  fetch(`${api}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, address, units_consumed: units }),
  })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("address").value = "";
      document.getElementById("units").value = "";
    });
}

window.addCustomer = addCustomer;