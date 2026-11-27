function searchHotel() {
    const city = document.getElementById("destination").value.trim();

    if (city === "") {
        alert("Please enter a destination!");
        return;
    }

    localStorage.setItem("selectedDestination", city);

    window.location.href =
        "pages/hotels.html?destination=" + encodeURIComponent(city);
}
function selectDestination(city) {
    localStorage.setItem("destination", city);
    window.location.href = "pages/hotels.html";
}
