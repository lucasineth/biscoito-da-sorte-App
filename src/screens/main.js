import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React, { useState, useCallback } from 'react';

const FRASES = [
  'uma novo biscoito',
  'Uma oportunidade inesperada mudará seu caminho muito em breve.',
  'Sua persistência está prestes a ser recompensada.',
  'Grandes conquistas começam com pequenas atitudes diárias.',
  'A sorte favorece quem age com coragem.',
  'Um novo aprendizado abrirá portas importantes.',
  'Confie mais na sua intuição — ela sabe o caminho.',
  'Uma amizade verdadeira trará boas notícias.',
  'O sucesso está mais próximo do que você imagina.',
  'Um desafio de hoje será motivo de orgulho amanhã.',
  'Algo que você perdeu voltará de forma melhor.',
  'Sua criatividade será sua maior vantagem esta semana.',
  'Um sonho antigo está prestes a ganhar força.',
  'A paciência será sua melhor estratégia.',
  'Uma surpresa agradável iluminará seus dias.',
  'O momento certo de começar é agora.',
  'Seu esforço silencioso está sendo notado.',
  'Um novo ciclo trará crescimento e prosperidade.',
  'A resposta que você procura já está dentro de você.',
  'Boas energias cercam suas próximas decisões.',
  'A mudança que você teme será sua libertação.',
  'Você vai encontrar dinheiro mas era seu mesmo.',
  'A dieta começa amanhã. E amanhã nunca chega.',
  'Seu talento é grande, mas sua preguiça é maior.',
  'Uma grande fortuna virá… se você trabalhar.',
  'Cuidado com decisões importantes depois das 23h.',
  'Você está a um café de distância de resolver tudo.',
  'Alguém pensa em você… provavelmente porque você deve algo.',
  'O universo conspira a seu favor — mas você precisa levantar do sofá.',
  'Uma surpresa chegará… pelo correio ou no grupo da família.',
  'Seu futuro é brilhante — use protetor solar.',
  'Grandes mudanças estão vindo. Comece limpando seu quarto.',
  'A sorte sorri para você. Escove os dentes.',
  'Oportunidade bate à sua porta. Atenda antes que vá embora.',
  'Você terá sucesso… depois de parar de procrastinar.',
  'Seu Wi-Fi cairá no momento mais importante. Prepare-se. Prosperidade acompanha quem age com disciplina.',
  'Sua próxima ideia pode ser sua maior fonte de renda.',
  'O dinheiro respeita quem sabe administrá-lo.',
  'Um investimento inteligente trará frutos duradouros.',
  'Sua visão estratégica abrirá portas inesperadas.',
  'Riqueza começa na mentalidade antes de chegar à carteira.',
  'Uma parceria trará crescimento financeiro.',
  'Seu esforço consistente criará estabilidade.',
  'O sucesso será proporcional à sua coragem.',
  'Uma decisão ousada trará retorno significativo.',
  'Oportunidades financeiras estão mais próximas do que parecem.',
  'Seu foco será sua maior moeda de valor.',
  'Grandes resultados exigem persistência silenciosa.',
  'A disciplina de hoje será o lucro de amanhã.',
  'Um novo ciclo de prosperidade está começando.',
];

const BISCOITO_FECHADO = require('../assets/biscoito.png');
const BISCOITO_ABERTO = require('../assets/biscoitoAberto.png');

const FRASE_INICIAL = FRASES[0];

export default function Main() {
  const [textoFrase, setTextoFrase] = useState(FRASE_INICIAL);
  const [isAberto, setIsAberto] = useState(false);

  const quebraBiscoito = useCallback(() => {
    const numeroAleatorio = Math.floor(Math.random() * FRASES.length);
    setTextoFrase(`"${FRASES[numeroAleatorio]}"`);
    setIsAberto(true);
  }, []);

  const resetarBiscoito = useCallback(() => {
    setTextoFrase(FRASE_INICIAL);
    setIsAberto(false);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={isAberto ? BISCOITO_ABERTO : BISCOITO_FECHADO}
        style={styles.img}
      />

      <Text style={styles.textoFrase}>{textoFrase}</Text>

      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.botao}
        onPress={isAberto ? resetarBiscoito : quebraBiscoito}
      >
        <Text style={styles.textoBotao}>
          {isAberto ? 'Novo biscoito' : 'Quebra o biscoito'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    width: 250,
    height: 250,
  },
  textoFrase: {
    fontSize: 20,
    color: '#dd7b22',
    margin: 30,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#dd7b22',
    width: 230,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  textoBotao: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
});
