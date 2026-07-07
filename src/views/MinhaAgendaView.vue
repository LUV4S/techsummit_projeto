<script setup>
import { useEventoStore } from '@/stores/evento';
const eventoStore = useEventoStore();
</script>

<template>
    <main>
        <section id="agenda" class="secao-conteudo fundo-claro">
        <div class="conteiner">
            <h2>Minha Agenda Pessoal</h2>
            <p class="subtitulo">Aqui estão as atividades que você selecionou para acompanhar.</p>
            
            <div class="lista-atividades">
                <div v-for="item in eventoStore.eventos">
                    <div class="card-atividade" v-show="item.inscrito">
                        <div class="horario">
                            <span>15/10</span>
                            {{ item.time }}
                        </div>
                        <div class="info">
                            <h3>{{ item.title }}</h3>
                            <p>{{ item.description }}</p>
                        </div>
                        <div class="acao">
                            <button type="button" class="botao botao-perigo" @click="eventoStore.desinscreverEvento(item.id)">
                                Cancelar Inscrição
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </main>
</template>

<style>

</style>