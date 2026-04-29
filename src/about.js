import './style.css'


document.querySelector('#about').innerHTML = `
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

<div class="container my-5 text-center"> 
<h2>Sobre el Proyecto</h2>
<p class="lead">Este proyecto es una aplicación web sencilla que consume datos de la API JSONPlaceholder. Está construido utilizando Vite para un desarrollo rápido y eficiente, y Bootstrap para un diseño moderno y responsivo.</p>
<p>El objetivo de esta aplicación es demostrar cómo consumir y mostrar datos de una API utilizando JavaScript puro, sin frameworks adicionales. La aplicación incluye páginas para mostrar publicaciones, tareas y usuarios.</p>
</div>

<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>

<div class="text-center my-5"> 

             <p class="text-dark">Hecha por Rosendo Maximiliano Rodriguez Alvarado</p>
</div>


<footer class="bg-dark text-white text-center py-4">
  <p class="mb-0">&copy; 2026 JSON App - Proyecto con Vite</p>
</footer>

`

