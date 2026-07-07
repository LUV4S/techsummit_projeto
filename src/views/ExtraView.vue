<script setup>
import { ref } from 'vue';

const novaMensagem = ref('');
const mural = ref([
  { 
    id: 1, 
    texto: "Contando os dias para o evento! 🚀" 
},{ 
    id: 2, 
    texto: "O workshop de Micro-frontends vai ser sensacional." 
}]);

function enviarMensagem() {
  if (novaMensagem.value.trim() !== '') {
    mural.value.push({
      id: Date.now(),
      texto: novaMensagem.value
    });
    novaMensagem.value = '';
  }
}

const formulario = ref({
  nome: '',
  email: '',
  mensagem: ''
});

function enviarContato() {
  alert('Mensagem enviada com sucesso!');
  formulario.value.nome = '';
  formulario.value.email = '';
  formulario.value.mensagem = '';
}
</script>

<template>
  <main>
    <section id="extras" class="secao-conteudo">
        <div class="conteiner">
            <h2>Palestrantes Confirmados</h2>
            <div class="grade-palestrantes">
                <div>
                    <span>👤</span>
                    <h3>Ana Silva</h3>
                    <p>Principal Engineer no Google</p>
                </div>
                <div>
                    <span>👤</span>
                    <h3>Carlos Eduardo</h3>
                    <p>Especialista em Cibersegurança</p>
                </div>
            </div>

            <h2 class="titulo-patrocinadores">Patrocinadores</h2>
            <div class="grade-patrocinadores">
                <div>Empresa Alfa</div>
                <div>Empresa Beta</div>
                <div>Empresa Gama</div>
            </div>
        </div>
    </section>

    <section id="contato" class="secao-conteudo fundo-claro">
        <div class="conteiner bloco-duplo">
            <div class="formulario-contato">
    <h2>Fale Conosco</h2>
    <form @submit.prevent="enviarContato">
        <input 
          type="text" 
          placeholder="Seu Nome" 
          v-model="formulario.nome" 
          required 
          class="campo-texto"
        >
        <input 
          type="email" 
          placeholder="Seu E-mail" 
          v-model="formulario.email" 
          required 
          class="campo-texto"
        >
        <textarea 
          placeholder="Sua Mensagem" 
          rows="4" 
          v-model="formulario.mensagem" 
          required 
          class="campo-texto"
        ></textarea>
        <button type="submit" class="botao botao-principal">Enviar Mensagem</button>
    </form>
</div>

            <div class="localizacao">
                <h2>Localização</h2>
                <p>📍 Centro de Convenções Digital / Online</p>
                <p class="sub-texto">Av. Principal da Tecnologia, 1010 - Centro</p>
                <div class="mapa">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d894.2490248482377!2d-48.85805421002391!3d-26.294226462178067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94deb022cf9abe45%3A0xc42cfb190fe4dc12!2sParque%20Opa%20Bier%2C%20Chopp%20e%20Cerveja%20Especial%20em%20Joinville!5e0!3m2!1spt-BR!2sbr!4v1783383962796!5m2!1spt-BR!2sbr" width="460" height="180" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
                </div>
            </div>
        </div>
    </section>

    <section id="mural" class="secao-conteudo">
        <div class="conteiner">
            <h2>Mural de Mensagens</h2>
            <p class="subtitulo">Deixe seu comentário ou expectativa para o evento!</p>
            
            <div class="caixa-mural">
                <div class="input-mural">
                    <input 
                      type="text" 
                      v-model="novaMensagem" 
                      placeholder="Escreva algo legal..." 
                      class="campo-texto"
                    >
                    <button @click="enviarMensagem" class="botao botao-sucesso">Publicar</button>
                </div>

                <div class="lista-mensagens">
                    <div v-for="msg in mural" class="item-mensagem">
                        <p>💬 {{ msg.texto }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  </main>
</template>

<style scoped>
.bloco-duplo {
    display: flex;
    gap: 3rem;
    flex-wrap: wrap;
}

.formulario-contato, .localizacao {
    flex: 1;
    min-width: 300px;
}

.formulario-contato form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1.5rem;
}

.campo-texto {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
}

.sucesso-aviso {
    color: #10b981;
    font-weight: bold;
    margin-top: 0.5rem;
}

.sub-texto {
    color: #666;
    margin-bottom: 1rem;
}

.mapa{
    background: #e5e7eb;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    border-radius: 4px;
    border: 1px solid #ccc;
}

.caixa-mural {
    max-width: 600px;
    margin: 0 auto;
}

.input-mural {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 2rem;
}

.lista-mensagens {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.item-mensagem {
    background: #f9f9f9;
    border-left: 4px solid #4f46e5;
    padding: 1rem;
    border-radius: 0 4px 4px 0;
    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.subtitulo {
    text-align: center;
    color: #666;
    margin-bottom: 1.5rem;
}
</style>