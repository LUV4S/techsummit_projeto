<script setup>
</script>

<template>
  <main>
    <section id="inicio" class="secao-destaque">
      <img src="/src/assets/banner.jpg" alt="Banner do Evento" class="imagem-fundo">
        <div class="camada-escura"></div>

        <div class="conteiner">
            <span class="etiqueta">Inscrições Abertas</span>
            <h1>Conectando Ideias, Criando o Futuro</h1>
            <p class="descricao">O maior evento de tecnologia e inovação do ano. Três dias de imersão com os principais nomes do mercado.</p>
            <div class="bloco-info">
                <p><strong>📅 Data:</strong> 15 a 17 de Outubro de 2026</p>
                <p><strong>📍 Local:</strong> Centro de Convenções Digital / Online</p>
            </div>
            <RouterLink class="botao botao-principal" to="cronograma">Ver Programação</RouterLink>
        </div>
    </section>
  </main>
</template>

<style>
.secao-destaque {
    position: relative;
    color: #fff;
    padding: 6rem 0;
    text-align: center;
    overflow: hidden;
    min-height: 75vh;
    display: flex;
    align-items: center;
}

.imagem-fundo {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 1;
}

.camada-escura {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.75);
    z-index: 2;
}

.secao-destaque .conteiner {
    position: relative;
    z-index: 3; 
    width: 90%;
    max-width: 800px;
    margin: 0 auto;
}

.etiqueta {
    display: inline-block;
    background-color: #4f46e5;
    padding: 0.3rem 1rem;
    border-radius: 50px;
    font-size: 0.85rem;
    font-weight: bold;
    text-transform: uppercase;
    margin-bottom: 1.5rem;
}

.secao-destaque h1 {
    font-size: 3rem;
    line-height: 1.2;
    margin-bottom: 1rem;
    font-weight: 800;
}

.descricao {
    font-size: 1.2rem;
    color: #ccc;
    margin-bottom: 2rem;
}

.blocos-info {
    margin-bottom: 2.5rem;
}

.blocos-info p {
    margin: 0.5rem 0;
    font-size: 1.1rem;
}
</style>