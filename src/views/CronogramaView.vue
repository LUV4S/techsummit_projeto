<script setup>
import { ref } from 'vue';
import { useEventoStore } from '@/stores/evento';

const eventoStore = useEventoStore();

const diaSelecionado = ref(1);
</script>

<template>
  <main>
    <section id="cronograma" class="secao-conteudo">
        <div class="conteiner">
            <h2>Cronograma do Evento</h2>
            
            <div class="abas-navegacao">
                <button :class="{ ativo: diaSelecionado === 1 }" @click="diaSelecionado = 1">Dia 1 (15/10)</button>
                <button :class="{ ativo: diaSelecionado === 2 }" @click="diaSelecionado = 2">Dia 2 (16/10)</button>
                <button :class="{ ativo: diaSelecionado === 3 }" @click="diaSelecionado = 3">Dia 3 (17/10)</button>
            </div>

            <div class="lista-atividades" v-for="item in eventoStore.eventos">
                <div class="card-atividade" v-show="item.dia === diaSelecionado">
                  <div class="horario">{{ item.time }}</div>
                  <div class="info">
                      <h3>{{ item.title }}</h3>
                      <p>{{ item.description }}</p>
                  </div>
                  <div class="acao">
                      <button v-if="!item.inscrito" type="button" class="botao botao-sucesso" @click="eventoStore.inscreverEvento(item.id)">
                        Quero ir
                      </button>
                      <button v-else type="button" class="botao botao-desabilitado" disabled>
                        Inscrito ✓
                      </button>
                  </div>
                </div>
            </div>
         </div>
    </section>
  </main>
</template>

<style>
.abas-navegacao {
    display: flex;
    justify-content: center;
    margin-bottom: 2rem;
}

.abas-navegacao button {
    background: none;
    border: none;
    padding: 0.5rem 1rem;
    font-size: 1rem;
    cursor: pointer;
}

.abas-navegacao button.ativo {
    border-bottom: 2px solid #4f46e5;
    color: #4f46e5;
    font-weight: bold;
}
</style>
