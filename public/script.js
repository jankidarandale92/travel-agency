function bookTrip() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const destination = document.getElementById("destination").value;
  const persons = document.getElementById("persons").value;

  if (!name || !email || !destination || !persons) {
    alert("Please fill all details");
    return;
  }

  fetch("/book", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      destination,
      persons,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      alert(data.message);
      closeBooking();
    })
    .catch(() => {
      alert("Error submitting booking");
    });
}

  function goToAdmin() {
    window.location.href = "/admin.html";
  }

  function goToAdminLogin() {
  window.location.href = "/admin-login.html";
}
function goToPackages() {
  document.getElementById("packages").scrollIntoView({
    behavior: "smooth"
  });
}
function selectPackage(destination, persons) {
  document.getElementById("destination").value = destination;
  document.getElementById("persons").value = persons;

  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}


async function loadPackages() {
  const res = await fetch("/packages");
  const packages = await res.json();

  const container = document.getElementById("packageCards");
  container.innerHTML = "";

  packages.forEach(pkg => {
    const card = document.createElement("div");
    card.className = "package-card";

    card.innerHTML = `
      <img src="${pkg.image}" alt="${pkg.title}" style="width:100%; height:150px; object-fit:cover; border-radius:10px;">
      <h3>${pkg.title}</h3>
      <p>${pkg.description}</p>
      <p><b>Price:</b> ₹${pkg.price}</p>
      <p><b>Duration:</b> ${pkg.days} days</p>
      <button onclick="selectPackage('${pkg.title}')">Book Now</button>
    `;

    container.appendChild(card);
  });
}

// Load packages on page load
loadPackages();

// Update booking destination only
function selectPackage(destination) {
  document.getElementById("destination").value = destination;
  openBooking();
}



function openBooking() {
  document.getElementById("bookingModal").style.display = "block";
}

function closeBooking() {
  document.getElementById("bookingModal").style.display = "none";
  clearBookingForm();
}

function clearBookingForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("destination").value = "";
  document.getElementById("persons").value = "";
}


function searchPackages() {
  const destination = document
    .getElementById("searchDestination")
    .value
    .toLowerCase();

  if (!destination) {
    alert("Please enter a destination");
    return;
  }

  // Scroll to packages section
  document.getElementById("packages").scrollIntoView({
    behavior: "smooth",
  });

  // Filter packages
  const cards = document.querySelectorAll(".package-card");

  let found = false;

  cards.forEach((card) => {
    const title = card.querySelector("h3").innerText.toLowerCase();

    if (title.includes(destination)) {
      card.style.display = "block";
      found = true;
    } else {
      card.style.display = "none";
    }
  });

  if (!found) {
    alert("No packages found for this destination");
  }
}

//navigation scroll/redirect
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}




