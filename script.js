const grid = document.querySelector(".flag-grid");
const searchInput = document.getElementById("search");
const continentFilter = document.getElementById("continent");
const alphabetFilter = document.getElementById("alphabet");
const cardinalFilter = document.getElementById("cardinal");
const countText = document.querySelector(".count");

let allCountries = [];

fetch(API_URL)
.then(r => r.json())
.then(data => {
    const list = data.map(c => ({
        c.name.common},
        flags: {
            png: `https://flagcdn.com/w320/${c.cca2.toLowerCase()}.png`,
            svg: `https://flagcdn.com/${c.cca2.toLowerCase()}.svg`
        },
    ))
})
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