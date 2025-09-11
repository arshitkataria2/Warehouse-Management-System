const api = "http://localhost:8080/api/stocks";
const token = sessionStorage.getItem('jwt');
if (!token) {
    window.location.href = '/login.html';
}
async function fetchStocks() {
    if (!token) {
        window.location.href = '/login.html';
        return;
    }

    try {
        const res = await fetch(api, {
            headers: { 'Authorization': 'Bearer ' + token }
        });

        if (res.status === 403 || res.status === 401) {
            localStorage.removeItem('jwt');
            window.location.href = '/login.html';
            return;
        }

        const data = await res.json();
        renderStocks(data);

    } catch (err) {
        console.error("Fetch error:", err);
    }
}

async function addStock() {
    const name = document.getElementById("itemSelect").value;
    const qty = parseInt(document.getElementById("quantityInput").value);
    if (!qty) return;

    try {
        const res = await fetch(api, { headers: { 'Authorization': 'Bearer ' + token } });
        const stocks = await res.json();
        const exist = stocks.find(s => s.name === name);

        if (exist) {
            await fetch(`${api}/${exist.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", 'Authorization': 'Bearer ' + token },
                body: JSON.stringify({ name, quantity: exist.quantity + qty, category: "food" })
            });
        } else {
            await fetch(api, {
                method: "POST",
                headers: { "Content-Type": "application/json", 'Authorization': 'Bearer ' + token },
                body: JSON.stringify({ name, quantity: qty,category: "food" })
            });
        }

        document.getElementById("quantityInput").value = "";
        fetchStocks();

    } catch (err) {
        console.error("Add/update error:", err);
    }
}

function changeInputQuantity(delta) {
    const input = document.getElementById("quantityInput");
    let val = parseInt(input.value) || 0;
    input.value = Math.max(0, val + delta);
}

async function deleteStock(id) {
    try {
        await fetch(`${api}/${id}`, { method: "DELETE", headers: { 'Authorization': 'Bearer ' + token } });
        fetchStocks();
    } catch (err) {
        console.error("Delete error:", err);
    }
}

async function updateStock(id, name, newQty) {
    try {
        await fetch(`${api}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", 'Authorization': 'Bearer ' + token },
            body: JSON.stringify({ name, quantity: newQty,category: "food" })
        });
        fetchStocks();
    } catch (err) {
        console.error("Update error:", err);
    }
}

function renderStocks(stocks) {
    const list = document.getElementById("stockList");
    const search = document.getElementById("search").value.toLowerCase();
    list.innerHTML = "";

    const icons = { burger:"🍔", pizza:"🍕", fries:"🍟", hotdog:"🌭", taco:"🌮", sandwich:"🥪", buns:"🥯",
        patty:"🥩", meat:"🍖", cheese:"🧀", pickle:"🥒", coke:"🥤", shake:"🥛", icecream:"🍦", sauce:"🫙",
        onion:"🧅", lettuce:"🥬", tomato:"🍅", chicken:"🍗", wrap:"🌯"
    };

    stocks
      .filter(s => s.name.toLowerCase().includes(search))
      .sort((a,b) => a.quantity - b.quantity)
      .forEach(s => {
        const li = document.createElement("li");
        if(s.quantity < 5) li.classList.add("low");
        li.innerHTML = `<div class="food">${icons[s.name]||"🍽️"} ${s.name}</div>
            <div class="quantity">
                <button onclick="changeQuantity('${s.id}',${s.quantity},-1,'${s.name}')">-</button>
                <input type="number" value="${s.quantity}" min="0" onchange="updateStock('${s.id}','${s.name}',parseInt(this.value)||0)">
                <button onclick="changeQuantity('${s.id}',${s.quantity},1,'${s.name}')">+</button>
                <button onclick="deleteStock('${s.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>`;
        list.appendChild(li);
    });
}

async function changeQuantity(id, currentQty, delta, name) {
    const newQty = Math.max(0, currentQty + delta);
    await updateStock(id, name, newQty);
}

document.getElementById("search").addEventListener("input", fetchStocks);
window.onload = fetchStocks;
