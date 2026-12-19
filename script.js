const grid = document.querySelector(".flag-grid");
const searchInput = document.getElementById("search");
const continentFilter = document.getElementById("continent");
const alphabetFilter = document.getElementById("alphabet");
const cardinalFilter = document.getElementById("cardinal");
const countText = document.querySelector(".count");

const API_URL = "https://cdn.jsdelivr.net/gh/mledoze/countries@master/countries.json";

let allCountries = [];

fetch(API_URL)
    .then(response => {
        if (!response.ok) {
            throw new Error(`Countries request failed (${response.status})`);
        }
        return response.json();
    })
    .then(data => {
        allCountries = data.map(country => ({
            name: {
                common: country.name.common
            },
            flags: {
                png: `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`,
                svg: `https://flagcdn.com/${country.cca2.toLowerCase()}.svg`
            },
            region: country.region,
            subregion: country.subregion,
            capital: country.capital,
            population: country.population
        }));

        allCountries.sort((a, b) =>
            a.name.common.localeCompare(b.name.common)
        );
        showFlags(allCountries);
    })
    .catch(error => {
        console.error(error);
        countText.textContent = "Unable to load flags - check your internet connection";
    });

function showFlags(countries) {
    countText.textContent = `${countries.length} / ${allCountries.length} flags`;
    grid.innerHTML = "";

    countries.forEach(country => {
        const card = document.createElement("div");
        card.className = "flag-card";

        const capital = country.capital?.[0] || "N/A";
        card.innerHTML = `
            <img class="flag-image" src="${country.flags.png}" alt="Flag of ${country.name.common}" loading="lazy">
            <h3>${country.name.common}</h3>
            <div class="country-info">
            <p><strong>Capital:</strong> ${capital}</p>
            <p><strong>Region:</strong> ${getContinent(country)}</p>
            <p><strong>Population:</strong> ${country.population?.toLocaleString() ?? "N/A"}</p>
            </div>
           
        `;

        grid.appendChild(card);
    });
}

function getContinent(country) {
    if (country.region === "Americas") {
        if (country.subregion === "South America") {
            return "South America";
        }
        return "North America";
    }
    return country.region;
}

function filterAndShow() {
    let filtered = [...allCountries];

    const search = searchInput.value.trim().toLowerCase();
    if (search) {
        filtered = filtered.filter(country =>
            country.name.common.toLowerCase().includes(search) ||
            country.capital?.[0]?.toLowerCase().includes(search)
        );
    }

    const continent = continentFilter.value;
    if (continent !== "all") {
        filtered = filtered.filter(country =>
            getContinent(country) === continent
        );
    }

    const letter = alphabetFilter.value;
    if (letter !== "all") {
        filtered = filtered.filter(country =>
            country.name.common.toUpperCase().startsWith(letter)
        );
    }

    const cardinal = cardinalFilter.value;
    if (cardinal !== "all") {
        filtered = filtered.filter(country =>
            country.name.common.toLowerCase().startsWith(cardinal.toLowerCase())
        );
    }

    showFlags(filtered);
}

searchInput.addEventListener("input", filterAndShow);
continentFilter.addEventListener("change", filterAndShow);
alphabetFilter.addEventListener("change", filterAndShow);
cardinalFilter.addEventListener("change", filterAndShow);
