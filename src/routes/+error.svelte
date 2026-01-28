<script>
  import { page } from '$app/stores';
</script>

<h1>Error {$page.status}</h1>
<p>{$page.error?.message}</p>
<p>Página no encontrada</p>
<a href="/app">Volver a APP</a> <br>
<a href="/">Volver a INICIO</a>