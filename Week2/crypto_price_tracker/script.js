// General Syntax: 
// fetch("API_URL", {
//     method: "GET",
//     headers: {
//         "header-name": "header-value"
//     }
// });
// query params are added in the end of url after adding an ? , if there are more than one query params, add them by using &

// async function getData() {
//     const result = await fetch("https://api.coingecko.com/api/v3/coins/markets?" +
//         "vs_currency=usd&" +
//         "order=market_cap_desc&" +
//         "per_page=10",
//         {
//             method: "GET", // Default method is GET so this line can be omitted as well
//             headers: {
//                 "x-cg-demo-api-key": "CG-JGGPMWvPN43ySUGb4w368V4f",
//             }
//         })
//     const data = await result.json();
//     console.log(data);

// }
// getData();

/*
try...catch handles errors that occur during the API call.

fetch() automatically throws errors for problems such as network
failures, but it does not throw errors for HTTP responses like 401,
404, or 500.

Therefore, we check response.ok. If it is false, we manually throw
an Error so that the catch block can handle the HTTP error as well.

Overall flow:
1. Send the API request using fetch().
2. Wait for the response.
3. Check response.ok.
4. Throw an error if the HTTP request failed.
5. Convert the response into JSON.
6. Use the data.
7. Handle any error in the catch block.
*/
function filterrows() {
    const searchinput = document.getElementById("input_text");
    const tablerows = document.querySelectorAll("#t1 tbody tr"); // Select all the elements in t1's tbody's tr tag
    const searchtext = searchinput.value.toLowerCase();
    tablerows.forEach(function (row) {
        const rowtext = row.cells[0].textContent.toLowerCase();
        row.style.display = rowtext.includes(searchtext) ? "" : "none";
    });
}

async function getData() {
    try {
        const params = new URLSearchParams({
            vs_currency: "usd",
            order: "market_cap_desc",
            per_page: "10"

        });
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?${params}`,
            {
                headers: {
                    "x-cg-demo-api-key": "CG-JGGPMWvPN43ySUGb4w368V4f",
                }
            }
        )
        if (!response.ok) {
            throw new Error(`HTTP error : ${response.status}`);
        }
        const data = await response.json();
        console.log(data);

        const table1 = document.getElementById("tb1");
        table1.innerHTML = ""; // clear old rows before re-rendering
        data.forEach(function (coin) {
            const row = document.createElement("tr");
            // .innerHTML is used to make changes in an html element that are beyond simple text changes
            row.innerHTML = ` 
             <td>${coin.name}</td>
            <td>$${coin.current_price}</td>
            <td>${coin.price_change_percentage_24h}%</td>
            `
            table1.appendChild(row);
        });
        filterrows(); // reapply current search text to the new rows

    } catch (error) {
        console.error(error)
    }
}

async function getDataAtInterval() {

    await getData();
    setTimeout(() => {
        getDataAtInterval();
    }, 30000);

}

function main() {
    // attach the listener once, before the first fetch
    document.getElementById("input_text").addEventListener("input", filterrows);
    getDataAtInterval();
}
main();





