const api = "http://localhost:8080/api/stocks";
const token = sessionStorage.getItem('jwt');
if (!token) window.location.href = '/login.html';

function getRole() {
    if (!token) return null;
    return JSON.parse(atob(token.split('.')[1])).role;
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
        renderStocks(data);

        // Hide Add Stock form for users
        if (getRole() !== "ROLE_MANAGER") {
            const controls = document.querySelector(".controls");
            if (controls) controls.style.display = "none";
        }
    } catch (err) {
        console.error(err);
    }
}

async function addStock() {
    if (getRole() !== "ROLE_MANAGER") return alert("Only managers can add stock");
    const name = document.getElementById("itemSelect").value;
    const qty = parseInt(document.getElementById("quantityInput").value);
    if (!qty) return;
    const res = await fetch(api);
    const stocks = await res.json();
    const exist = stocks.find(s => s.name === name);
    if (exist) {
        await fetch(`${api}/${exist.id}`, {
            method: "PUT",
            headers: { "Content-Type":"application/json", 'Authorization':'Bearer '+token },
            body: JSON.stringify({ name, quantity: exist.quantity+qty, category:"food" })
        });
    } else {
        await fetch(api, {
            method:"POST",
            headers: { "Content-Type":"application/json", 'Authorization':'Bearer '+token },
            body: JSON.stringify({ name, quantity: qty, category:"food" })
        });
    }
    document.getElementById("quantityInput").value = "";
    fetchStocks();
}

function changeInputQuantity(delta) {
    const input = document.getElementById("quantityInput");
    input.value = Math.max(0,(parseInt(input.value)||0)+delta);
}

async function deleteStock(id) { if (getRole() !== "ROLE_MANAGER") return; await fetch(`${api}/${id}`, { method:"DELETE", headers:{'Authorization':'Bearer '+token} }); fetchStocks(); }
async function updateStock(id,name,newQty){ if (getRole() !== "ROLE_MANAGER") return; await fetch(`${api}/${id}`, { method:"PUT", headers:{"Content-Type":"application/json",'Authorization':'Bearer '+token}, body:JSON.stringify({name,quantity:newQty,category:"food"}) }); fetchStocks(); }

function renderStocks(stocks){
    const list = document.getElementById("stockList");
    const search = document.getElementById("search").value.toLowerCase();
    list.innerHTML = "";
    const role = getRole();
    const icons = { burger:"🍔", pizza:"🍕", fries:"🍟", hotdog:"🌭", taco:"🌮", sandwich:"🥪", buns:"🥯",
        patty:"🥩", meat:"🍖", cheese:"🧀", pickle:"🥒", coke:"🥤", shake:"🥛", icecream:"🍦", sauce:"🫙",
        onion:"🧅", lettuce:"🥬", tomato:"🍅", chicken:"🍗", wrap:"🌯" };

    stocks.filter(s=>s.name.toLowerCase().includes(search))
        .sort((a,b)=>a.quantity-b.quantity)
        .forEach(s=>{
            const li=document.createElement("li");
            if(s.quantity<5) li.classList.add("low");
            let controls="";
            if(role==="ROLE_MANAGER"){
                controls=`<button onclick="changeQuantity('${s.id}',${s.quantity},-1,'${s.name}')">-</button>
                          <input type="number" value="${s.quantity}" min="0" onchange="updateStock('${s.id}','${s.name}',parseInt(this.value)||0)">
                          <button onclick="changeQuantity('${s.id}',${s.quantity},1,'${s.name}')">+</button>
                          <button onclick="deleteStock('${s.id}')"><i class="fa-solid fa-trash"></i></button>`;
            } else controls=`<span>${s.quantity}</span>`; // view-only
            li.innerHTML=`<div class="food">${icons[s.name]||"🍽️"} ${s.name}</div><div class="quantity">${controls}</div>`;
            list.appendChild(li);
        });
}

async function changeQuantity(id,currentQty,delta,name){
    if(getRole()!=="ROLE_MANAGER") return;
    await updateStock(id,name,Math.max(0,currentQty+delta));
}

document.getElementById("search").addEventListener("input",fetchStocks);
window.onload = fetchStocks;
