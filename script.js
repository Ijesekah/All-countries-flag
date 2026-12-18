const grid = document.querySelector(".flag-grid");
const searchInput = document.getElementById("search");
const continentFilter = document.getElementById("continent");
const alphabetFilter = document.getElementById("alphabet");
const cardinalFilter = document.getElementById("cardinal");
const countText = document.querySelector(".count");

let allCountries = [];

fetch("https://restcountries.com/v3.1/all?fields=name,flags,region,subregion,capital,population")
    .then(response => {
        if (!response.ok) {
            throw new Error(`Unable to load countries (${response.status})`);
        }
        return response.json();
    })
    .then(data => {
        allCountries = data.sort((a, b) =>
            a.name.common.localeCompare(b.name.common)
        );
        showFlags(allCountries);
    })
    .catch(error => {
        console.error(error);
        countText.textContent = "Unable to load flags";
    });

function getContinent(c){
    if(c.region ==="Americas"){
        if(c.subregion && c.subregion.includes("South")) return "South America";
        return "North America";
    }
    return c.region;
}

function showFlags(list) {
    grid.innerHTML = "";
    countText.textContent = `${list.length} / ${allCountries.length} flags`;

    list.forEach(country => {
        const card = document.createElement("div");
        card.className = "flag-card";
        card.innerHTML = `
        <img class="flag-image" src="${country.flags.png}" alt="${country.name.common} flag">
        <h3>${country.name.common}</h3>
        <p>${getContinent(country)} · ${country.subregion || ""}</p>
        `;
        grid.appendChild(card);
    });
}

function applyFilters() {
    const search = searchInput.value.trim().toLowerCase();
    const continent = continentFilter.value;
    const alphabet = alphabetFilter.value;
    const cardinal = cardinalFilter.value;

    const filtered = allCountries.filter(c => {
        if (continent !== "all" && getContinent(c) !== continent) return false;
        if(search && !c.name.common.toLowerCase().includes(search)) return false;
        if (alphabet !== "all" && !c.name.common.toLowerCase().startsWith(alphabet.toLowerCase())) return false;
        if (cardinal !== "all" && !(c.subregion && c.subregion.includes(cardinal))) return false;
        return true;
    });

    showFlags(filtered);
}
searchInput.addEventListener("input", applyFilters);
continentFilter.addEventListener("change", applyFilters);
alphabetFilter.addEventListener("change", applyFilters);
cardinalFilter.addEventListener("change", applyFilters);