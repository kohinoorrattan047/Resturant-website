const CAFE={name:"Kohix Cafe ",phone:"+91 98787 14299",addr:"3B2 Market, Mohali",time:"10:00 AM – 11:00 PM"};
const MENU=[
{id:1,c:"Fast Food",n:"Veg Burger",p:99,e:"🍔",v:1},
{id:2,c:"Fast Food",n:"Cheese Burger",p:129,e:"🍔",v:1},
{id:3,c:"Fast Food",n:"Chicken Burger",p:149,e:"🍔",v:0},
{id:4,c:"Fast Food",n:"French Fries",p:79,e:"🍟",v:1},
{id:5,c:"Fast Food",n:"Peri Peri Fries",p:99,e:"🍟",v:1},
{id:6,c:"Fast Food",n:"Cheese Pizza",p:149,e:"🍕",v:1},
{id:7,c:"Fast Food",n:"Paneer Pizza",p:179,e:"🍕",v:1},
{id:8,c:"Fast Food",n:"Grilled Sandwich",p:89,e:"🥪",v:1},
{id:9,c:"Fast Food",n:"Veg Wrap",p:109,e:"🌯",v:1},
{id:10,c:"Fast Food",n:"Chicken Wrap",p:129,e:"🌯",v:0},
{id:11,c:"Fast Food",n:"Veg Momos (6)",p:89,e:"🥟",v:1},
{id:12,c:"Fast Food",n:"White Sauce Pasta",p:139,e:"🍝",v:1},
{id:13,c:"Drinks",n:"Hot Coffee",p:69,e:"☕",v:1},
{id:14,c:"Drinks",n:"Cold Coffee",p:99,e:"🧋",v:1},
{id:15,c:"Drinks",n:"Masala Chai",p:39,e:"🍵",v:1},
{id:16,c:"Drinks",n:"Lemon Iced Tea",p:79,e:"🍋",v:1},
{id:17,c:"Drinks",n:"Fresh Lime Soda",p:59,e:"🥤",v:1},
{id:18,c:"Drinks",n:"Virgin Mojito",p:99,e:"🍹",v:1},
{id:19,c:"Shakes",n:"Chocolate Shake",p:129,e:"🍫",v:1},
{id:20,c:"Shakes",n:"Strawberry Shake",p:119,e:"🍓",v:1},
{id:21,c:"Shakes",n:"Oreo Shake",p:139,e:"🍪",v:1},
{id:22,c:"Shakes",n:"Mango Shake",p:119,e:"🥭",v:1},
{id:23,c:"Shakes",n:"Banana Shake",p:99,e:"🍌",v:1},
{id:24,c:"Shakes",n:"Kitkat Shake",p:149,e:"🍫",v:1},
{id:25,c:"Desserts",n:"Brownie with Ice Cream",p:129,e:"🍰",v:1},
{id:26,c:"Desserts",n:"Vanilla Ice Cream",p:69,e:"🍨",v:1}
];
const $=s=>document.querySelector(s);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const getCart=()=>load("cart",{});
const cartCount=()=>Object.values(getCart()).reduce((a,b)=>a+b,0);
const cartTotal=()=>Object.entries(getCart()).reduce((s,[id,q])=>s+MENU.find(m=>m.id==id).p*q,0);
function addCart(id,d){const c=getCart();c[id]=(c[id]||0)+d;if(c[id]<=0)delete c[id];save("cart",c);navBadge()}
function toast(t){let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";e.className="toast";document.body.appendChild(e)}e.textContent=t;e.style.display="block";setTimeout(()=>e.style.display="none",2200)}
function navBadge(){const b=$("#cb");if(b)b.textContent=cartCount()}
function layout(page){
  const L=[["index.html","Home"],["menu.html","Menu"],["order.html","Order"],["contact.html","Book Table"]];
  document.body.insertAdjacentHTML("afterbegin",`<nav><div class="wrap"><a class="logo" href="index.html"><span>☕</span><span>${CAFE.name}</span></a><div class="links">${L.map(l=>`<a href="${l[0]}" class="${l[0]==page?"on":""}">${l[1]}${l[0]=="order.html"?` <span class="badge" id="cb">0</span>`:""}</a>`).join("")}</div></div></nav>`);
  document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap">${CAFE.name} · ${CAFE.addr} · ${CAFE.phone}<br>Open: ${CAFE.time}</div></footer>`);
  navBadge();
}
const MENU_IMAGES = {
    1: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    2: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    3: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=85",
    4: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    5: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85",
    6: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",
    7: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85",
    8: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
    9: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85",
    10: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85",
    11: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85",
    12: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
    13: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    14: "https://images.unsplash.com/photo-1509042239860-a550ce710b93?auto=format&fit=crop&w=900&q=85",
    15: "https://images.unsplash.com/photo-1544787219-7f47a4c0a3f0?auto=format&fit=crop&w=900&q=85",
    16: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd47?auto=format&fit=crop&w=900&q=85",
    17: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",
    18: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=85",
    19: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85",
    20: "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=900&q=85",
    21: "https://images.unsplash.com/photo-1579954115567-dff2eeb6fdeb?auto=format&fit=crop&w=900&q=85",
    22: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=85",
    23: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=900&q=85",
    24: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85",
    25: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    26: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"
};

const FOOD_PHOTOS = {
  1: "veg-burger.jpg",
  2: "cheese-burger.jpg",
  3: "chicken-burger.jpg",
  4: "french-fries.jpg",
  5: "peri-peri-fries.jpg",
  6: "cheese-pizza.jpg",
  7: "paneer-pizza.jpg",
  8: "grilled-sandwich.jpg",
  9: "veg-wrap.jpg",
  10: "chicken-wrap.jpg",
  11: "veg-momos.jpg",
  12: "white-sauce-pasta.jpg",
  13: "hot-coffee.jpg",
  14: "cold-coffee.jpg",
  15: "masala-chai.jpg",
  16: "lemon-iced-tea.jpg",
  17: "fresh-lime-soda.jpg",
  18: "virgin-mojito.jpg",
  19: "chocolate-shake.jpg",
  20: "strawberry-shake.jpg",
  21: "oreo-shake.jpg",
  22: "mango-shake.jpg",
  23: "banana-shake.jpg",
  24: "kitkat-shake.jpg",
  25: "brownie-icecream.jpg",
  26: "vanilla-icecream.jpg"
};

function itemCard(m) {
  const q = getCart()[m.id] || 0;
  const photo = FOOD_PHOTOS[m.id];

  return `
    <div class="card menu-item-card">
      <div class="menu-food-image">
        <img
          src="images/${photo}"
          alt="${m.n}"
          loading="lazy"
          onerror="this.style.display='none';this.parentElement.classList.add('image-fallback')"
        >
        <span class="food-category">${m.c}</span>
      </div>

      <div class="menu-item-info">
        <b class="menu-item-name">
          <span class="${m.v ? "veg" : "nv"}"></span>
          ${m.n}
        </b>
        <div class="mu">${m.c}</div>

        <div class="row menu-item-bottom" style="border:0;padding-bottom:0">
          <b class="menu-item-price">₹${m.p}</b>
          ${
            q
            ? `<span class="qty">
                <button onclick="chg(${m.id},-1)">−</button>
                <b>${q}</b>
                <button onclick="chg(${m.id},1)">+</button>
              </span>`
            : `<button class="btn sm" onclick="chg(${m.id},1)">Add +</button>`
          }
        </div>
      </div>
    </div>
  `;
}
