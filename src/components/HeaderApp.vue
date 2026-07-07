<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="barra-navegacao">
        <div class="conteiner">
            <RouterLink class="logo" to="/">Tech<span>Summit</span></RouterLink>
            <nav>
                <RouterLink to="/">Início</RouterLink>

                <RouterLink to="/cronograma">Cronograma</RouterLink>

                <RouterLink to="/minha-agenda">Minha Agenda</RouterLink>

                <RouterLink to="/palestrantes-e-patrocinadores">Palestrantes & Patrocinadores</RouterLink>
            </nav>
        </div>
    </header>
</template>

<style scoped>
  .barra-navegacao {
    background: #222;
    padding: 1rem 0;
}

.barra-navegacao .conteiner {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.barra-navegacao a {
    color: #ccc;
    text-decoration: none;
    margin-left: 1rem;
}

.barra-navegacao .router-link-active, .barra-navegacao a:hover {
    color: #fff;
}
</style>