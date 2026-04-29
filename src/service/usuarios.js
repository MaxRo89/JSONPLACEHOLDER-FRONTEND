import { getData } from '/src/service/userService.js'

import '../style.css'

const URL= 'https://jsonplaceholder.typicode.com/users';
getData(URL)
    .then(users => {
        let dataTable = users.map(item=>`
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>${item.address.street}, ${item.address.city}</td>
                <td>${item.phone}</td>
                <td>${item.website}</td>
            </tr>
        `).join('')
        
        let s=`  

        <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div class="container">
            <a class="navbar-brand fw-bold" href="./index.html">JSON App</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
                <li class="nav-item"><a class="nav-link active" href="./index.html">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="/posts.html">Posts</a></li>
                <li class="nav-item"><a class="nav-link" href="/todos.html">Todos</a></li>
                <li class="nav-item"><a class="nav-link" href="/users.html">Usuarios</a></li>
                <li class="nav-item"><a class="nav-link" href="/about.html">About</a></li>
            </ul>
            </div>
        </div>
        </nav>

        <div class="text-center mt-5 mb-5">
              <button class="btn boton-color" onclick="window.location.href='./index.html'">Volver al Inicio</button>
        </div>
        <br>
        <br>

        <table >
            <thead>
                <tr>
                    <th>id</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Dirección</th>
                    <th>Teléfono</th>
                    <th>Sitio Web</th>
                </tr>
            </thead>
            <tbody>
                ${dataTable}
            </tbody>
        </table>

        <footer class="bg-dark text-white text-center py-4">
        <p class="mb-0">&copy; 2026 JSON App - Proyecto con Vite</p>
        </footer>
        `
        document.querySelector('#users').innerHTML = s
    })
    .catch(error => {
        console.error('Error en testFetchPosts:', error);
    }); 
