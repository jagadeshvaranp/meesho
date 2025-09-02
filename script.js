let inputSearch = document.querySelector(".Search");
let recentinput = [];

let inputform = document.getElementById("inputform");
let listresend = document.getElementById("listresend");
let listresendHTML = "";

////////// close of search bar //////////
inputSearch.addEventListener("input", () => {
  if (inputSearch.value.trim()) {
    document.getElementById("closesearch").style.display = "block";
  } else {
    document.getElementById("closesearch").style.display = "none";
  }
});

////////// form submit //////////
inputform.addEventListener("submit", (e) => {
  e.preventDefault();

  let value = inputSearch.value.trim();
  if (value) {
    recentinput.push(value);

    // re-render recent inputs
    listresendHTML = "<h3>Recent Searches</h3>";
    for (let i = 0; i < recentinput.length; i++) {
      listresendHTML += `
        <div class="listresend-item">
          <i class="material-icons">refresh</i>
          <p>${recentinput[i]}</p>
        </div>`;
    }
    listresend.innerHTML = listresendHTML;

    inputSearch.value = ""; // clear search bar after submit
    document.getElementById("closesearch").style.display = "none";
  }
});

////////// close button (X) //////////
document.getElementById("closesearch").addEventListener("click", () => {
  inputSearch.value = "";
  document.getElementById("closesearch").style.display = "none";
});
