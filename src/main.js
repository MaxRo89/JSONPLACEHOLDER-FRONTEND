import './style.css'


document.querySelector('#app').innerHTML = `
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

<!-- Hero Seccion -->
<div class="container mt-5">
  <div class="p-5 mb-4 bg-light rounded-3 shadow text-center">
    <h1 class="display-5 fw-bold">Explora JSONPlaceholder</h1>
    <p class="fs-5">
      Una pagina web para visualizar datos de una API pública usando Fetch y Bootstrap.
    </p>
    <button class="btn  btn-outline-primary btn-lg me-2" onclick="window.location.href='./posts.html'">Ver Posts</button>
    <button class="btn btn-outline-secondary btn-lg " onclick="window.location.href='./users.html'">Ver Usuarios</button>
  </div>
</div>

<!-- Cards seccion -->
<div class="container mb-5">
  <div class="row text-center">

    <div class="col-md-4">
      <div class="card shadow-sm mb-4">
        <div class="card-body">
          <h5 class="card-title">Posts</h5>
          <p class="card-text">Consulta publicaciones de ejemplo desde la API.</p>
          <button class="btn btn-primary" onclick="window.location.href='./posts.html'">Ir</button>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card shadow-sm mb-4">
        <div class="card-body">
          <h5 class="card-title">Usuarios</h5>
          <p class="card-text">Visualiza información de usuarios.</p>
          <button class="btn btn-primary" onclick="window.location.href='./users.html'">Ir</button>
        </div>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card shadow-sm mb-4">
        <div class="card-body">
          <h5 class="card-title">Todos</h5>
          <p class="card-text">Tabla de Todos desde la API.</p>
          <button class="btn btn-primary" onclick="window.location.href='./todos.html'">Ir</button>
        </div>
      </div>
    </div>

  </div>
</div>


<footer class="bg-dark text-white text-center py-4">
  <p class="mb-0">&copy; 2026 JSON App - Proyecto con Vite</p>
</footer>

`

