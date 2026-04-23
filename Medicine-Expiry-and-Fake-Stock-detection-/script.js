// =======================
// BACKEND DATA STORE
// =======================
let medicines = [];


// =======================
// LOAD FROM MYSQL (BACKEND)
// =======================
function loadMedicines() {
  fetch("http://localhost:5000/all")
    .then(res => res.json())
    .then(data => {
      medicines = data;
      console.log("Data Loaded ✅", medicines);
    })
    .catch(err => {
      console.log("Backend Error ❌", err);
    });
}


// =======================
// ADD MEDICINE (MYSQL)
// =======================
function addMedicine() {
  let name = document.getElementById("name").value;
  let batch = document.getElementById("batch").value;
  let expiry = document.getElementById("expiry").value;

  if (!name || !batch || !expiry) {
    document.getElementById("msg").innerText = "Please fill all fields!";
    return;
  }

  fetch("http://localhost:5000/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, batch, expiry })
  })
    .then(res => res.text())
    .then(msg => {
      document.getElementById("msg").innerText = msg;

      document.getElementById("name").value = "";
      document.getElementById("batch").value = "";
      document.getElementById("expiry").value = "";

      loadMedicines(); // refresh data
    })
    .catch(() => {
      document.getElementById("msg").innerText = "Server Error ❌";
    });
}


// =======================
// SHOW EXPIRED
// =======================
function getExpired() {
  let today = new Date();
  let rows = "";

  medicines.forEach(m => {
    if (new Date(m.expiry) < today) {
      rows += `<tr style="color:red;">
        <td>${m.name}</td>
        <td>${m.batch}</td>
        <td>${m.expiry}</td>
      </tr>`;
    }
  });

  document.getElementById("data").innerHTML =
    rows || "<tr><td colspan='3'>No expired medicines</td></tr>";
}


// =======================
// SHOW DUPLICATE
// =======================
function getDuplicate() {
  let map = {};
  let rows = "";

  medicines.forEach(m => {
    map[m.batch] = (map[m.batch] || 0) + 1;
  });

  medicines.forEach(m => {
    if (map[m.batch] > 1) {
      rows += `<tr style="color:orange;">
        <td>${m.name}</td>
        <td>${m.batch}</td>
        <td>${m.expiry}</td>
      </tr>`;
    }
  });

  document.getElementById("data").innerHTML =
    rows || "<tr><td colspan='3'>No duplicates found</td></tr>";
}


// =======================
// NEAR EXPIRY (30 DAYS)
// =======================
function getNearExpiry() {
  let today = new Date();
  let rows = "";

  medicines.forEach(m => {
    let diff = (new Date(m.expiry) - today) / (1000 * 60 * 60 * 24);

    if (diff <= 30 && diff > 0) {
      rows += `<tr style="color:blue;">
        <td>${m.name}</td>
        <td>${m.batch}</td>
        <td>${m.expiry}</td>
      </tr>`;
    }
  });

  document.getElementById("data").innerHTML =
    rows || "<tr><td colspan='3'>No near expiry medicines</td></tr>";
}


// =======================
// NAVIGATION
// =======================
function goDashboard() {
  window.location.href = "dashboard.html";
}

function goBack() {
  window.location.href = "index.html";
}

function goNext() {
  window.location.href = "expiry.html";
}

function goStock() {
  window.location.href = "stock.html";
}

function goHome() {
  window.location.href = "index.html";
}


// =======================
// AUTO LOAD (IMPORTANT)
// =======================
loadMedicines(); 