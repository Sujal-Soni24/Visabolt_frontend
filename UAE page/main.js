const items = ["Dubai", "Egypt", "Germany", "Malaysia", "United States", "Thailand","Switzerland","Seychelles","Russia","Morocco","Norway","Maldives"];
const searchBox = document.getElementById("searchBox");
const dropdown = document.getElementById("searchDropdown");

searchBox.addEventListener("input", function() {
  const query = this.value.toLowerCase();
  dropdown.innerHTML = ""; // clear old results

  if (query) {
    const filtered = items.filter(item => item.toLowerCase().includes(query));

    filtered.forEach(item => {
      const option = document.createElement("div");
      option.textContent = item;
      option.addEventListener("click", function() {
        searchBox.value = item;  // set value
        dropdown.style.display = "none"; // hide dropdown
      });
      dropdown.appendChild(option);
    });

    dropdown.style.display = filtered.length ? "block" : "none";
  } else {
    dropdown.style.display = "none";
  }
});
