// * Assegnazione Variabili
const kilometriUtente = document.getElementById("chilometriUtente");
const under18 = document.getElementById("radioDefault1");
const over65 = document.getElementById("radioDefault2");
const calcola = document.getElementById("btn");
const costoBiglietto = document.getElementById("costoBiglietto");

calcola.addEventListener("click", (e) => {
  e.preventDefault();

  const km = kilometriUtente.value;
  let prezzoAlKm = 0.21 * km;

  if (under18.checked) {
    let scontoUnder18 = prezzoAlKm * 0.8;
    costoBiglietto.textContent = scontoUnder18 + '€';
  } else if (over65.checked) {
    let scontoOver65 = prezzoAlKm * 0.6;
    costoBiglietto.textContent = scontoOver65 + '€';
  } else {
    costoBiglietto.textContent = prezzoAlKm + '€';
  }
});
