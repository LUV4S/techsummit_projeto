import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useEventoStore = defineStore('evento', () => {
  const eventos = ref([{
    id: 1,
    dia: 1,
    time: "09:00 - 10:00",
    title: "Abertura: O Impacto da IA na Próxima Década",
    description: "Uma visão geral sobre como a inteligência artificial moldará o mercado de trabalho e o desenvolvimento de software nos próximos anos.",
    inscrito: false
  },{
    id: 2,
    dia: 1,
    time: "10:30 - 12:00",
    title:"Workshop: Dominando Arquiteturas de Micro-frontends",
    description:"Aprenda na prática como componentizar grandes aplicações mantendo a performance e a independência dos times.",
    inscrito: false
  },{
      id: 3,
      dia: 2,
      time: "14:00 - 15:30",
      title: "Palestra: O Futuro do Desenvolvimento Web com Vue 3",
      description: "Descubra as novidades do ecossistema do Vue e como performar melhor.",
      inscrito: false
  },{
      id: 4,
      dia: 3,
      time: "16:00 - 17:30",
      title: "Painel: Segurança da Informação e LGPD",
      description: "Discussão com especialistas sobre privacidade de dados e segurança em aplicações modernas.",
      inscrito: false
  }])

  function inscreverEvento(idEvento) {
    const evento = eventos.value.find(e => e.id === idEvento)
    if (evento) {
      evento.inscrito = true
    }
  }

  function desinscreverEvento(idEvento) {
    const evento = eventos.value.find(e => e.id === idEvento)
    if (evento) {
      evento.inscrito = false
    }
  }

  return { eventos, inscreverEvento, desinscreverEvento }
})
