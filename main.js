let users = [];
async function loadData() {
  try {
    const response = await fetch('users.json');
    if (!response.ok) throw new Error('Ошибка загрузки JSON');
    const data = await response.json();
    users = data.users;
    renderUsers();
    showMessage('success', 'Данные загружены');
  } catch (err) {
    showMessage('error', err.message);
  }
}
function renderUsers(list = users) {
  const container = document.querySelector('.user-list');
  container.innerHTML = `<h2 class="section-title">Список Пользователей</h2>` +
    list.map(user => `
      <div class="user-item">
        <img src="${user.avatar}" class="user-avatar">
        <div class="user-info">
          <div class="user-name">${user.name}</div>
          <div class="user-detail">Email: <a href="mailto:${user.email}">${user.email}</a></div>
          <div class="user-detail">Phone: ${user.phone}</div>
          <div class="user-detail">Company: ${user.company}</div>
        </div>
        <button class="btn-delete" onclick="deleteUser(${user.id})">Удалить</button>
      </div>
    `).join('');
}
function searchUsers() {
  const value = document.getElementById('searchInput').value.toLowerCase();
  const filtered = users.filter(u => u.name.toLowerCase().includes(value));
  renderUsers(filtered);
}
async function addUser(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const password = document.getElementById('password').value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?\d{10,15}$/;
  if (!emailRegex.test(email)) { showMessage('error', 'Неверный email'); return; }
  if (!phoneRegex.test(phone)) { showMessage('error', 'Неверный телефон'); return; }
  if (password.length < 6) { showMessage('error', 'Пароль минимум 6 символов'); return; }
  const newUser = {
    id: Date.now(),
    name,
    email,
    phone,
    company: 'Новая компания',
    avatar: `https://i.pravatar.cc/50?img=${Math.floor(Math.random()*70)}`
  };
  try {
    await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      body: JSON.stringify(newUser),
      headers: {'Content-Type':'application/json'}
    });
    users.push(newUser);
    renderUsers();
    showMessage('success', 'Пользователь добавлен');
    event.target.reset();
  } catch {
    showMessage('error', 'Ошибка добавления');
  }
}
function deleteUser(id) {
  if (!confirm('Удалить пользователя?')) return;
  users = users.filter(u => u.id !== id);
  renderUsers();
  showMessage('success', 'Пользователь удалён');
}
function findUserById(arr, id, index = 0) {
  if (index >= arr.length) return null;
  if (arr[index].id === id) return arr[index];
  return findUserById(arr, id, index + 1);
}
function loadWithThen() {
  fetch('users.json')
    .then(res => res.json())
    .then(data => console.log('Через then:', data))
    .catch(err => console.error(err));
}
function showMessage(type, text) {
  const errorBlock = document.getElementById('errorNotification');
  const successBlock = document.getElementById('successNotification');
  errorBlock.classList.add('hidden'); successBlock.classList.add('hidden');

  if (type === 'error') { errorBlock.textContent = text; errorBlock.classList.remove('hidden'); }
  else { successBlock.textContent = text; successBlock.classList.remove('hidden'); }

  setTimeout(() => { errorBlock.classList.add('hidden'); successBlock.classList.add('hidden'); }, 3000);
}