const BASE_URL = "https://open.er-api.com/v6/latest/";

const dropdowns = document.querySelectorAll(".drop-down select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".exchangeRate");


// Fill dropdowns


for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option")
        newOption.innerText = currCode;
        newOption.value = currCode;
        select.append(newOption)
    }


    select.addEventListener("change", (evt) => {
        updateFlag(evt.target)
    })
}


// Update Flags


const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];

    if (!countryCode) return;
    if (element.value === "") {
        img.style.display = "none"
        return;
    }

    let newSrc = `https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;

}



// Convert Currency


btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    if (fromCurr.value === "" || toCurr.value === "") {
        msg.innerText = "Please Select both Countries"
    }

    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "0000"
    }
    // console.log(fromCurr.value, toCurr.value)

    try {
        const URL = `${BASE_URL}${fromCurr.value}`;
        let reponse = await fetch(URL)
        let data = await reponse.json();

        console.log(data)


        if (!data.rates || !data.rates[toCurr.value]) {
            msg.innerText = "Currency not supported!";
            return;
        }

        let rate = data.rates[toCurr.value]

        let finalAmount = amtVal * rate;
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`
    } catch (err) {
        console.log(err);
        msg.innerText = "Error fetching exchange rate!";
    }
})






// Alternate code



/*const BASE_URL = "https://open.er-api.com/v6/latest/";

const dropdowns = document.querySelectorAll(".drop-down select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector("#fromCurrency");
const toCurr = document.querySelector("#toCurrency");
const msg = document.querySelector(".exchangeRate");

// Fill dropdowns
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let option = document.createElement("option");
        option.innerText = currCode;
        option.value = currCode;

        if (select.id === "fromCurrency" && currCode === "USD") {
            option.selected = true;
        }

        if (select.id === "toCurrency" && currCode === "PKR") {
            option.selected = true;
        }

        select.append(option);
    }

    updateFlag(select);

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Update Flag
function updateFlag(element) {
    let countryCode = countryList[element.value];

    if (!countryCode) return;

    let img = element.parentElement.querySelector("img");
    img.src = `https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`;
}

// Convert Currency
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);

    if (amtVal < 1 || isNaN(amtVal)) {
        amtVal = 1;
        amount.value = 1;
    }

    try {
        const response = await fetch(`${BASE_URL}${fromCurr.value}`);
        const data = await response.json();

        console.log(data);

        if (!data.rates || !data.rates[toCurr.value]) {
            msg.innerText = "Currency not supported!";
            return;
        }

        const rate = data.rates[toCurr.value];
        const finalAmount = amtVal * rate;

        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

    } catch (err) {
        console.log(err);
        msg.innerText = "Error fetching exchange rate!";
    }
});*/



