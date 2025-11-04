const cards1 = document.getElementsByClassName("uae");

for (let i = 0; i < cards1.length; i++) {
    cards1[i].addEventListener("click", function() {
        window.location.href = "UAE page/index.html";
    });
};

const cards2 = document.getElementsByClassName("egypt");

for (let i = 0; i < cards2.length; i++) {
    cards2[i].addEventListener("click", function() {
        window.location.href = "UAE page/egypt.html";
    });
};

const cards3 = document.getElementsByClassName("germany");

for (let i = 0; i < cards3.length; i++) {
    cards3[i].addEventListener("click", function() {
        window.location.href = "UAE page/germany.html";
    });
};

const cards4 = document.getElementsByClassName("malaysia");

for (let i = 0; i < cards4.length; i++) {
    cards4[i].addEventListener("click", function() {
        window.location.href = "UAE page/malaysia.html";
    });
};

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


const currentDate= new Date();

currentDate.setDate(currentDate.getDate()+3);

const futureDate = currentDate.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: 'numeric',
        minute:'numeric',
        second:'numeric',
        hour12:false 
    }); 

const updateDate=document.querySelectorAll(".estimateDate");

for(i=0;i<updateDate.length;i++){
  updateDate[i].innerHTML=futureDate
};