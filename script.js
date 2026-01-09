let orders = [];

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.getElementById(pageId).style.display = 'block';
  if(pageId === 'order') renderOrders();
  if(pageId === 'tracking') renderTracking();
}

function changeQty(btn, delta) {
  let span = btn.parentElement.querySelector('span');
  let qty = parseInt(span.innerText);
  qty += delta;
  if(qty < 1) qty = 1;
  span.innerText = qty;
}

function addToOrder(name, price) {
  const dishCard = event.target.parentElement;
  let qty = parseInt(dishCard.querySelector('span').innerText);

  let order = {name, price, qty, status: 'Ordered'};
  orders.push(order);
  alert(`✅ ${name} x${qty} added to your order!`);

  renderOrders();
  renderTracking();

  simulateOrderStatus(order);
}

function renderOrders() {
  const list = document.getElementById('orderList');
  list.innerHTML = '';
  let total = 0;
  orders.forEach((o,i) => {
    let li = document.createElement('li');
    li.innerHTML = `${o.name} x${o.qty} - ₹${o.price*o.qty} <button onclick="cancelOrder(${i})">Cancel</button>`;
    list.appendChild(li);
    total += o.price*o.qty;
  });
  document.getElementById('totalPrice').innerText = total;
}

function cancelOrder(index) {
  if(confirm('Are you sure you want to cancel this order?')) {
    orders.splice(index,1);
    renderOrders();
    renderTracking();
  }
}

function renderTracking() {
  const tList = document.getElementById('trackingList');
  tList.innerHTML = '';
  orders.forEach(o => {
    let li = document.createElement('li');
    li.innerText = `${o.name} x${o.qty} - Status: ${o.status}`;
    tList.appendChild(li);
  });
}

function simulateOrderStatus(order) {
  setTimeout(()=>{ order.status='Cooking 🍳'; renderTracking(); },2000);
  setTimeout(()=>{ order.status='Out for Delivery 🚚'; renderTracking(); },5000);
  setTimeout(()=>{ order.status='Delivered ✅'; renderTracking(); },8000);
}

// Show home on page load
showPage('home');
