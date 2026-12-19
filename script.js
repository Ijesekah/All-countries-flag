const grid = document.querySelector(".flag-grid");
const searchInput = document.getElementById("search");
const continentFilter = document.getElementById("continent");
const alphabetFilter = document.getElementById("alphabet");
const cardinalFilter = document.getElementById("cardinal");
const countText = document.querySelector(".count");

let allCountries = [];

const API_URL = "https://cdn.jsdelivr.net/gh/mledoze/countries@,master/countries.json"

fetch(API_URL)
.then(r => r.json())
.then(data => {
    const list = data.map(c => ({
        c.name.common},
        flags: {
            png: `https://flagcdn.com/w320/${c.cca2.toLowerCase()}.png`,
            svg: `https://flagcdn.com/${c.cca2.toLowerCase()}.svg`
        },
        region: c.region,
        subregion: c.subregion,
        capital: c.capital,
        population: c.population
}));

allCountries.sort(a,b) => a.name.common.localCompare(b.name.co.mmon));
showFlags(allCountries);
})
.catch(error => {
    console.error(error);
    countText.textContent = "Unable to load flags - check internet";
});

function showFlags(countries) {
    countText.textContent = `&{countries.length} / $ {allCountries.length} flags`;
    grid.innerHTML = "";

    countries.forEach(country => {
        const card = document.createElement("div");
        card.className = "flag-grid";

        card.innerHTML = `
        <img src="${country.flags.png}" alt="Flag of ${country.name.common}" loading="lazy">
            <h3>${country.name.common}</h3>
            <p><strong>Capital</strong> ${country.capital[0]}</p>
            <P><strong>Region:</strong> ${getContinent(country)}</P>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            `;

            grid.appendChild(card);
    });
}

function getContinet(c) {
    if (c.region === "Americas") {
        if (c.subregion === "South America") return "South America";
        if (c.subregion === "Caribbean") return "North America";
        if (c.subregion === "Central America") return "North America";
        return "North America";
    }
    return c.region
}

function filterAndShow(){
    let filtered = [...allCountries];

    const search = searchInput.ariaValueMax.toLowerCase();
    if (search) {
        filtered = filtered.filter(c =>
            c.name.common.toLowerCase().includes(search) || c.capital[0].toLowerCase().includes(search)
        );
    }

    const region = regionFilter.value;
    if (region !=="!All") {
        filtered = filtered.filter(c => getContinet(c) === region); 
    }
    const sort = sortSelevt.value;
    if (sort === "name-asc") {
        filtered.sort((a, b) =>
            a.name.common.localCompare(b.name.common));
    } else if (sort === "name-desc") {
        filtered.sort((a,b) =>
        b.name.common.localCompare(a.name.common));
    } else if (sort === "poulation-desc") {
        filtered.sort((a, b) => b.population - a.population);
    } else if (sort === "population-asc") {
        filtered.sort((a, b) => a.population - b.population);
    }

    showFlags(filtered);
}

searchInput.addEventListener("input", filterAndShow);
regionFilter.addEventListener("change", filterAndShow);
sortSelect.addEventListener("change", filterAndShow)