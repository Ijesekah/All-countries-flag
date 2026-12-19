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
        const card
    })
    
}
