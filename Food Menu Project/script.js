let allFoods = [];
let cart = [];

async function loadMenu() {
  const data = {
    menu: [
      {
        category: "veg",
        items: [
          { name: "Idly", price: 30, image: "https://static.toiimg.com/photo/68631114.cms" },
          { name: "Dosa", price: 40, image: "https://vismaifood.com/storage/app/uploads/public/8b4/19e/427/thumb__1200_0_0_0_auto.jpg" },
          { name: "Poori", price: 45, image: "https://img.freepik.com/premium-photo/poori-masala-curry-aloo-sabzi-puri_466689-77508.jpg" },
          { name: "Pongal", price: 50, image: "https://files.prokerala.com/recipes/pics/620x360/venn-pongal-41.jpg" }
        ]
      },
      {
        category: "nonveg",
        items: [
          { name: "Chicken Biryani", price: 120, image: "https://static.vecteezy.com/system/resources/previews/040/703/949/non_2x/ai-generated-royal-feast-master-the-art-of-chicken-biryani-at-home-generative-ai-photo.jpg" }
        ]
      }
    ]
  };

  // map + flatMap
  allFoods = data.menu.flatMap(cat =>
    cat.items.map(item => ({ ...item, category: cat.category }))
  );

  displayFoods(allFoods);
}

loadMenu();


// 🟢 DISPLAY FOODS (map)
function displayFoods(foodArray) {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  foodArray.map(food => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${food.image}" width="100%">
      <h3>${food.name}</h3>
      <p>₹${food.price}</p>
      <button>Add to Cart</button>
    `;

    card.querySelector("button").addEventListener("click", () => addToCart(food));
    menuDiv.appendChild(card);
  });
}


// 🟢 FILTER VEG
function showVeg() {
  const vegFoods = allFoods.filter(food => food.category === "veg");
  displayFoods(vegFoods);
}


// 🟢 SEARCH (filter)
document.getElementById("search").addEventListener("input", e => {
  const text = e.target.value.toLowerCase();
  const result = allFoods.filter(food =>
    food.name.toLowerCase().includes(text)
  );
  displayFoods(result);
});


// 🟢 ADD TO CART
function addToCart(food) {
  const exists = cart.find(item => item.name === food.name);

  exists
    ? exists.qty++
    : cart.push({ ...food, qty: 1 });

  updateCart();
}


// 🟢 REMOVE FROM CART (filter)
function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCart();
}


// 🟢 UPDATE CART UI (map + reduce)
function updateCart() {
  const cartList = document.getElementById("cartList");
  cartList.innerHTML = "";

  // map for UI
  cart.map(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} (x${item.qty}) - ₹${item.price * item.qty}
      <button onclick="removeFromCart('${item.name}')">❌</button>
    `;
    cartList.appendChild(li);
  });

  // reduce for total
  const total = cart.reduce((sum, item) =>
    sum + item.price * item.qty, 0
  );

  document.getElementById("total").textContent = total;
}
