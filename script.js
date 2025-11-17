// Open Booking Modal
function openBooking(movieName) {
  document.getElementById("bookingModal").classList.add("show");
  document.getElementById("selectedMovie").textContent = movieName;
  generateSeats();
}

// Close Booking Modal
function closeBooking() {
  document.getElementById("bookingModal").classList.remove("show");
}

// Generate Seat Grid
function generateSeats() {
  const seatGrid = document.getElementById("seatGrid");
  seatGrid.innerHTML = "";
  for (let i = 1; i <= 40; i++) {
    const seat = document.createElement("div");
    seat.classList.add("seat");
    seat.textContent = i;
    seat.addEventListener("click", () => toggleSeat(seat));
    seatGrid.appendChild(seat);
  }
}

let selectedSeats = [];
const pricePerSeat = 250;

function toggleSeat(seat) {
  if (seat.classList.contains("booked")) return;
  seat.classList.toggle("selected");
  const seatNum = seat.textContent;
  if (selectedSeats.includes(seatNum)) {
    selectedSeats = selectedSeats.filter((s) => s !== seatNum);
  } else {
    selectedSeats.push(seatNum);
  }
  updatePrice();
}

function updatePrice() {
  const total = selectedSeats.length * pricePerSeat;
  document.getElementById("totalPrice").textContent = total;
}

// Confirm Booking
function confirmBooking() {
  const movie = document.getElementById("selectedMovie").textContent;
  const theater = document.getElementById("theater").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const total = selectedSeats.length * pricePerSeat;

  if (!date || selectedSeats.length === 0) {
    alert("Please select date and seats!");
    return;
  }

  const booking = {
    movie,
    theater,
    date,
    time,
    seats: selectedSeats,
    total,
  };

  localStorage.setItem("booking", JSON.stringify(booking));
  window.location.href = "confirmation.html";
}

// Movie Search Filter
const searchBar = document.getElementById("searchBar");
searchBar.addEventListener("input", () => {
  const query = searchBar.value.toLowerCase();
  const movies = document.querySelectorAll(".movie-card");
  movies.forEach((movie) => {
    const title = movie.dataset.title.toLowerCase();
    movie.style.display = title.includes(query) ? "block" : "none";
  });
});
