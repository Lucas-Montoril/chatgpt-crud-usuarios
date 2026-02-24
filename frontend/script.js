function loadUsers() {
  fetch('http://localhost:3000/users')
    .then(response => response.json())
    .then(users => {
      const list = document.getElementById('list');
      list.innerHTML = '';
      users.forEach(user => {
        list.innerHTML += `
          <li>
            ${user.name}
            <button onclick="deleteUser(${user.id})">Excluir</button>
          </li>
        `;
      });
    });
}

function addUser() {
  fetch('http://localhost:3000/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      password: document.getElementById('password').value
    })
  }).then(() => {
    loadUsers();
  });
}

function deleteUser(id) {
  fetch(`http://localhost:3000/users/${id}`, {
    method: 'DELETE'
  }).then(() => {
    loadUsers();
  });
}

loadUsers();