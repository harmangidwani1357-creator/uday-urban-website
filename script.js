// ===== STEP 1: Our list of items =====
// category = group, price = SAMPLE price in rupees, inStock = true or false.
// The shop owner can add or change items here.
var items = [
  { name: "Basmati Rice (1 kg)",     category: "Groceries", price: 120, inStock: true,  icon: "🍚" },
  { name: "Toor Dal (1 kg)",         category: "Groceries", price: 150, inStock: true,  icon: "🫘" },
  { name: "Wheat Atta (5 kg)",       category: "Groceries", price: 260, inStock: true,  icon: "🌾" },
  { name: "Sugar (1 kg)",            category: "Groceries", price: 48,  inStock: true,  icon: "🍬" },
  { name: "Sunflower Oil (1 L)",     category: "Groceries", price: 140, inStock: true,  icon: "🛢️" },
  { name: "Tea Powder (250 g)",      category: "Groceries", price: 110, inStock: true,  icon: "🍵" },
  { name: "Poha (500 g)",            category: "Groceries", price: 45,  inStock: true,  icon: "🥣" },
  { name: "Eggs (6 pcs)",            category: "Groceries", price: 48,  inStock: false, icon: "🥚" },
  { name: "Milk (500 ml)",           category: "Dairy",     price: 30,  inStock: true,  icon: "🥛" },
  { name: "Curd (400 g)",            category: "Dairy",     price: 35,  inStock: true,  icon: "🥣" },
  { name: "Butter (100 g)",          category: "Dairy",     price: 58,  inStock: false, icon: "🧈" },
  { name: "Paneer (200 g)",          category: "Dairy",     price: 90,  inStock: true,  icon: "🧀" },
  { name: "Biscuits",                category: "Snacks",    price: 20,  inStock: true,  icon: "🍪" },
  { name: "Potato Chips",            category: "Snacks",    price: 20,  inStock: true,  icon: "🥔" },
  { name: "Namkeen (200 g)",         category: "Snacks",    price: 45,  inStock: true,  icon: "🥨" },
  { name: "Chocolate Bar",           category: "Snacks",    price: 40,  inStock: true,  icon: "🍫" },
  { name: "Bath Soap",               category: "Household", price: 40,  inStock: true,  icon: "🧼" },
  { name: "Detergent Powder (1 kg)", category: "Household", price: 120, inStock: true,  icon: "🧺" },
  { name: "Dishwash Liquid",         category: "Household", price: 99,  inStock: false, icon: "🍽️" },
  { name: "Toothpaste",              category: "Household", price: 75,  inStock: true,  icon: "🪥" }
];

// ===== STEP 2: Settings and things the page needs to remember =====
var whatsappNumber = "918305756006"; // Store WhatsApp number with India country code (91).
var openHour = 0;                      // Store is open 24 hours.
var closeHour = 24;                    // 24-hour operation.

var currentCategory = "All";           // which category is selected
var myList = [];                       // customer's list: each entry is { index, qty }

// ===== STEP 3: Find the parts of the page we want to change (DOM) =====
var searchBox = document.getElementById("searchBox");
var itemGrid = document.getElementById("itemGrid");
var listItems = document.getElementById("listItems");
var totalRow = document.getElementById("totalRow");
var sendBtn = document.getElementById("sendBtn");
var clearBtn = document.getElementById("clearBtn");
var fabCount = document.getElementById("fabCount");
var toast = document.getElementById("toast");
var openStatus = document.getElementById("openStatus");
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");
var chips = document.querySelectorAll(".chip");

// ===== STEP 4: Draw the item cards =====
function showItems() {
  var text = searchBox.value.toLowerCase().trim();
  var html = "";
  var found = 0;

  for (var i = 0; i < items.length; i++) {
    var item = items[i];

    // Does it match the selected category AND the typed text?
    var categoryOk = (currentCategory === "All" || item.category === currentCategory);
    var textOk = item.name.toLowerCase().includes(text);

    if (categoryOk && textOk) {
      found = found + 1;

      if (item.inStock) {
        html += '<article class="card">' +
          '<div class="card-icon">' + item.icon + '</div>' +
          '<h3>' + item.name + '</h3>' +
          '<p class="price">₹' + item.price + '</p>' +
          '<span class="badge in">In stock</span>' +
          '<button class="add-btn" onclick="addItem(' + i + ')">Add to list</button>' +
          '</article>';
      } else {
        html += '<article class="card soldout">' +
          '<div class="card-icon">' + item.icon + '</div>' +
          '<h3>' + item.name + '</h3>' +
          '<p class="price">₹' + item.price + '</p>' +
          '<span class="badge out">Out of stock</span>' +
          '<button class="add-btn" disabled>Unavailable</button>' +
          '</article>';
      }
    }
  }

  // Nothing matched? Offer to ask the store on WhatsApp.
  if (found === 0) {
    html = '<div class="not-found"><p>We could not find "' + searchBox.value + '" in the website product list yet.</p>' +
           '<p>Please check with the store directly. The product list can be updated by the store.</p></div>';
  }

  itemGrid.innerHTML = html;
}

// ===== STEP 5: Category buttons =====
function setCategory(category) {
  currentCategory = category;

  // Highlight only the chosen button
  for (var i = 0; i < chips.length; i++) {
    if (chips[i].dataset.category === category) {
      chips[i].classList.add("active");
    } else {
      chips[i].classList.remove("active");
    }
  }
  showItems();
}

// ===== STEP 6: My list =====
function addItem(index) {
  // Is the item already in the list? If yes, increase its quantity.
  var found = false;
  for (var i = 0; i < myList.length; i++) {
    if (myList[i].index === index) {
      myList[i].qty = myList[i].qty + 1;
      found = true;
    }
  }
  if (!found) {
    myList.push({ index: index, qty: 1 });
  }
  showList();
  showToast(items[index].name + " added to your list");
}

// change = +1 or -1
function changeQty(position, change) {
  myList[position].qty = myList[position].qty + change;
  if (myList[position].qty <= 0) {
    myList.splice(position, 1);        // remove it from the list
  }
  showList();
}

function clearList() {
  myList = [];
  showList();
}

function showList() {
  var html = "";
  var total = 0;
  var totalQty = 0;
  var message = "Hello Urban Uday Kirana, I would like to order:\n";

  for (var i = 0; i < myList.length; i++) {
    var item = items[myList[i].index];
    var qty = myList[i].qty;

    total = total + item.price * qty;
    totalQty = totalQty + qty;
    message = message + "- " + qty + " x " + item.name + "\n";

    html += '<li><span>' + item.name + '</span>' +
            '<span class="qty">' +
            '<button onclick="changeQty(' + i + ', -1)">-</button>' + qty +
            '<button onclick="changeQty(' + i + ', 1)">+</button>' +
            '</span></li>';
  }

  if (myList.length === 0) {
    html = '<li class="empty">Your list is empty. Tap "Add to list" on an item.</li>';
    totalRow.textContent = "";
    sendBtn.style.display = "none";
    clearBtn.style.display = "none";
  } else {
    totalRow.textContent = "Approx. total: ₹" + total + " (sample prices)";
    sendBtn.style.display = whatsappNumber ? "block" : "none";
    clearBtn.style.display = "block";
  }

  listItems.innerHTML = html;
  fabCount.textContent = totalQty;
  if (whatsappNumber) {
    sendBtn.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
  }
}

// ===== STEP 7: Small pop-up message =====
var toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 1800);
}

// ===== STEP 8: "Open now" or "Closed now" (uses the visitor's clock) =====
function updateOpenStatus() {
  // The store operates 24 hours a day, so it is always shown as open.
  openStatus.textContent = "● Open 24 hours";
  openStatus.className = "status open";
}

// ===== STEP 9: Connect buttons to functions (events) =====
searchBox.addEventListener("input", showItems);      // typing in the search box
clearBtn.addEventListener("click", clearList);

for (var i = 0; i < chips.length; i++) {
  chips[i].addEventListener("click", function () {
    setCategory(this.dataset.category);
  });
}

// Phone menu: open/close, and close it again after choosing a link
menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});
nav.addEventListener("click", function () {
  nav.classList.remove("open");
});

// ===== STEP 10: Run when the page first opens =====
updateOpenStatus();
showItems();
showList();
