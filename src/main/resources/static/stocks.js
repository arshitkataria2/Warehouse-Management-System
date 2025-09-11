const api = "http://localhost:8080/api/stocks";
const token = sessionStorage.getItem('jwt');
if (!token) window.location.href = '/login.html';

function syntaxHighlight(json) {
    return json.replace(/("(\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b\d+\.?\d*\b)/g, match => {
        let cls = 'number';
        if (/^"/.test(match)) {
            cls = /:$/.test(match) ? 'key' : 'string';
        }
        return `<span class="${cls}">${match}</span>`;
    });
}

async function fetchStocks() {
    try {
        const res = await fetch(api, { headers: { 'Authorization': 'Bearer ' + token } });
        if (res.status === 403 || res.status === 401) {
            sessionStorage.removeItem('jwt');
            window.location.href = '/login.html';
            return;
        }
        const data = await res.json();
        document.getElementById("stockList").innerHTML = syntaxHighlight(JSON.stringify(data, null, 2));
    } catch {
        document.getElementById("stockList").textContent = "Error fetching data";
    }
}

window.onload = fetchStocks;
