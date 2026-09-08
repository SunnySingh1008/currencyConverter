const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll("select");
let btn = document.querySelector("button");
let fromCurr = document.querySelector(".from");
let toCurr = document.querySelector(".to");
let msg = document.querySelector(".Exchange");

for (let select of dropdowns) {
  for (let currcode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currcode;
    newOption.value = currcode;
    select.append(newOption);
    if (select.name === "from" && currcode === "USD") {
      newOption.selected = "selected";
    }
    if (select.name === "to" && currcode === "INR") {
      newOption.selected = "selected";
    }
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}
let updateFlag = (eve) => {
  let currcode = eve.value;
  let countycode = countryList[currcode];
  let image = eve.parentElement.querySelector("img");
  image.src = `https://flagsapi.com/${countycode}/flat/64.png`;
};
btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector("input");
  let amtvalue = Number(amount.value);
  if (amtvalue < 1) {
    amtvalue = 1;
    amount.value = "1";
  }
  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();
  const URL = `${BASE_URL}/${from}.json`;

  try {
    let response = await fetch(URL);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    let data = await response.json();
    let rate = data[from][to];
    let finalAmount = Number((amtvalue * rate).toFixed(2));
    msg.innerText = `${amtvalue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (err) {
    console.error("Fetch failed:", err);
    msg.innerText = "Error fetching rate. Try again.";
  }
});
