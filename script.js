const form = document.getElementById("fuel-form");

const distanceInput = document.getElementById("distance");
const consumptionInput = document.getElementById("consumption");
const priceInput = document.getElementById("price");
const passengersInput = document.getElementById("passengers");
const roundTripInput = document.getElementById("round-trip");

const totalDistanceElement = document.getElementById("total-distance");
const totalFuelElement = document.getElementById("total-fuel");
const totalCostElement = document.getElementById("total-cost");
const personCostElement = document.getElementById("person-cost");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let distance = Number(distanceInput.value);
    const consumption = Number(consumptionInput.value);
    const price = Number(priceInput.value);
    const passengers = Number(passengersInput.value);

    if (roundTripInput.checked) {
        distance *= 2;
    }

    const totalFuel = distance * consumption / 100;
    const totalCost = totalFuel * price;
    const personCost = totalCost / passengers;

    totalDistanceElement.textContent = distance.toFixed(1);
    totalFuelElement.textContent = totalFuel.toFixed(2);
    totalCostElement.textContent = totalCost.toFixed(2);
    personCostElement.textContent = personCost.toFixed(2);
});

form.addEventListener("reset", function () {
    totalDistanceElement.textContent = "0";
    totalFuelElement.textContent = "0";
    totalCostElement.textContent = "0";
    personCostElement.textContent = "0";
});