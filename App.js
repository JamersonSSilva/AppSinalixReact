import React, { useState, useRef } from 'react';

import {
  Animated,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Alert,
} from 'react-native';

import { TELAS } from './constants/telas';
import styles from './Styles/styles';
import { salvarPerfil, carregarPerfil } from './services/storage';

export default function App() {
  const [motivoSelecionado, setMotivoSelecionado] = useState('');
  const [nivelSelecionado, setNivelSelecionado] = useState('');
  const [frequenciaSelecionada, setFrequenciaSelecionada] = useState('');
  const [metaSelecionada, setMetaSelecionada] = useState('');
  const [telaAtual, setTelaAtual] = useState(TELAS.INICIO);
  const fadeAnim = useRef(new Animated.Value(1) ).current;
  const [motivo, setMotivo] = useState('');
  const [nivel, setNivel] = useState('');
  const [frequencia, setFrequencia] = useState('');
  const [meta, setMeta] = useState('');
  const verificarResposta = (
    resposta,
    correta,
    proximaTela
  ) => {

    if (resposta === correta) {
      trocarTela(proximaTela);  
    } else {
      Alert.alert(
        'Ops!',
        'Resposta incorreta. Tente novamente.'
      );
    }

  };

  const trocarTela = (novaTela) => {

    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {

      setTelaAtual(novaTela);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

    });

  };


  if (telaAtual === TELAS.INICIO) {

    return (

      <ImageBackground
        source={require('./assets/telainicio.png')}
        style={styles.background}
        resizeMode="cover"
      >

        <Animated.View
          style={[
            styles.overlay,
            { opacity: fadeAnim }
          ]}
        >

          
        <View style={styles.botaocomecar}>
           <TouchableOpacity
              style={styles.botaoInicio}
              onPress={() => trocarTela(TELAS.LOGIN)}
            >
               
                   <Text style={styles.textoBotaoInicio}>
                     Começar
                   </Text>
           

          </TouchableOpacity>
        </View> 
        </Animated.View>

      </ImageBackground>

    );

  }

  if (telaAtual === TELAS.LOGIN) {

      return (

        <ImageBackground
          source={require('./assets/telalogin2.png')}
          style={styles.background}
          resizeMode="cover"
        >

          <View style={styles.loginContainer}>

            <Text style={styles.tituloLogin}>
              Login
            </Text>

            <TextInput
              placeholder="Email"
              placeholderTextColor="#999"
              style={styles.input}
            />

            <TextInput
              placeholder="Senha"
              placeholderTextColor="#999"
              secureTextEntry={true}
              style={styles.input}
            />

            <TouchableOpacity
              style={styles.botaoLogin}
              onPress={() => trocarTela(TELAS.APRESENTACAO1)}
            >

              <Text style={styles.textoEntrar}>
                Entrar
              </Text>

            </TouchableOpacity>

            <View style={styles.areaCadastro}>

              <Text style={styles.TextoNt}>
                Não tem uma conta?
              </Text>

              <TouchableOpacity
                onPress={() => trocarTela(TELAS.CADASTRO)}
              >

                <Text style={styles.linkEntrar}>
                  Clique aqui para cadastrar
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </ImageBackground>

      );

  }
    if (telaAtual === TELAS.APRESENTACAO1) {

      return (

        <TouchableOpacity
          style={{ flex: 1 }}
          activeOpacity={1}
          onPress={() => trocarTela(TELAS.APRESENTACAO2)}
        >

          <ImageBackground
            source={require('./assets/telaApSandrinha.png')}
            style={styles.background}
            resizeMode="cover"
          />

        </TouchableOpacity>

      );

     }

  if (telaAtual === TELAS.APRESENTACAO2) {
    return (
      <TouchableOpacity
        style={{ flex: 1 }}
        activeOpacity={1}
        onPress={() => trocarTela(TELAS.APRESENTACAO3)}
      >
        <ImageBackground
          source={require('./assets/telaAp2Sandrinha.png')}
          style={styles.background}
          resizeMode="cover"
        />
      </TouchableOpacity>
    );
  }
  if (telaAtual === TELAS.APRESENTACAO3) {
    return (
    <ImageBackground
      source={require('./assets/telaApSandrinha3.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.containerRosa}>
        {[
          'Familiar Surdo',
          'Eu sou surdo/a',
          'Para me comunicar',
          'Por diversão',
          'Outros',
        ].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.botaoRosa,
              motivoSelecionado === item && styles.botaoSelecionadoRosa
            ]}
            onPress={() => setMotivoSelecionado(item)}
          >
            <Text style={styles.textoBotaoRosa}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
            style={styles.botaoContinuarRosa}
            onPress={() => {
              if (!motivoSelecionado) {
                Alert.alert('Selecione uma opção');
                return;
              }

              setMotivo(motivoSelecionado);
              trocarTela(TELAS.APRESENTACAO4);
            }}
          >
            <Text style={styles.textoContinuar}>
                Continuar
              </Text>
            </TouchableOpacity>
      </View>
    </ImageBackground>
 );
}

if (telaAtual === TELAS.APRESENTACAO4) {
  return (
    <ImageBackground
      source={require('./assets/TelaApSandrinha4.png')}
      style={styles.background}
      resizeMode="cover"
    >

      <View style={styles.containerAzul}>

        {[
          'Nunca vi antes',
          'Sei alguns sinais',
          'Já estudei um pouco',
          'Consigo me comunicar',
          'Sou fluente',
        ].map((item) => (
         <TouchableOpacity
                key={item}
                style={[
                  styles.botaoAzul,
                  nivelSelecionado === item && styles.botaoAzulSelecionado
                ]}
                onPress={() => setNivelSelecionado(item)}
              >
                <Text
                  style={[
                    styles.textoBotaoAzul,
                    nivelSelecionado === item && styles.textoSelecionado
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
        ))}
                    <TouchableOpacity
                style={styles.botaoContinuarAzul}
                onPress={() => {
                  if (!nivelSelecionado) {
                    Alert.alert('Selecione uma opção');
                    return;
                  }

                  setNivel(nivelSelecionado);
                  trocarTela(TELAS.APRESENTACAO5);
                }}
              >
               <Text style={styles.textoContinuar}>
                  Continuar
                </Text>
              </TouchableOpacity>

          </View>

    </ImageBackground>
  );
}

if (telaAtual === TELAS.APRESENTACAO5) {
  return (
    <ImageBackground
      source={require('./assets/TelaApSandrinha5.png')}
      style={styles.background}
      resizeMode="cover"
    >

      <View style={styles.containerRosa}>

        {[
          '1 a 2 dias',
          '3 a 4 dias',
          '5 dias',
          'Todos os dias',
        ].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.botaoRosa,
              frequenciaSelecionada === item && styles.botaoSelecionadoRosa
            ]}
            onPress={() => setFrequenciaSelecionada(item)}
          >
            <Text style={styles.textoBotaoRosa}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
           style={styles.botaoContinuarRosa}
          onPress={() => {
            if (!frequenciaSelecionada) {
              Alert.alert('Selecione uma opção');
              return;
            }

            setFrequencia(frequenciaSelecionada);
            trocarTela(TELAS.APRESENTACAO6);
          }}
        >
           <Text style={styles.textoContinuar}>
              Continuar
            </Text>
          </TouchableOpacity>

      </View>

    </ImageBackground>
  );
}

if (telaAtual === TELAS.APRESENTACAO6) {
  return (
    <ImageBackground
      source={require('./assets/TelaApSandrinha6.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.containerAzul}>

        {[
          '5 minutos/dia',
          '10 minutos/dia',
          '15 minutos/dia',
          '20 minutos/dia',
          '25 minutos/dia',
        ].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.botaoAzul,
              metaSelecionada === item && styles.botaoSelecionadoAzul
            ]}
            onPress={() => setMetaSelecionada(item)}
          >
            <Text style={styles.textoBotaoAzul}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.botaoFinalizar} 
          onPress={() => {
            if (!metaSelecionada) {
              Alert.alert('Selecione uma opção');
              return;
            }

            setMeta(metaSelecionada)
            trocarTela(TELAS.NOTIFICACAO);
          }}
        >
          <Text style={styles.textoFinalizar}>
            Finalizar
          </Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

  if (telaAtual === TELAS.CADASTRO) {
  return (
    <ImageBackground
      source={require('./assets/telacadastro.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.cadastroContainer}>

        <Text style={styles.tituloCadastro}>
          Cadastro
        </Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#999"
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
        />

        <TextInput
          placeholder="Confirmar Senha"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
        />

        <TextInput
          placeholder="Telefone"
          placeholderTextColor="#999"
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.botaoCadastro}
          onPress={() => trocarTela('login')}
        >
          <Text style={styles.textoCadastrar}>
            Cadastrar
          </Text>
        </TouchableOpacity>

        <View style={styles.areaCadastro}>
          <Text style={styles.textoCadastro}>
            Já tem uma conta?
          </Text>

          <TouchableOpacity
            onPress={() => trocarTela(TELAS.LOGIN)}
          >
            <Text style={styles.linkCadastro}>
              Clique aqui para entrar
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </ImageBackground>
  );
}
if (telaAtual === TELAS.NOTIFICACAO) {
  return (
    <ImageBackground
      source={require('./assets/TelaNotificacaoSandrinha.png')}
      style={styles.background}
      resizeMode="cover"
    >
      

      <View style={styles.containerBotaoNotificacao1}>
        <TouchableOpacity style={styles.botaoEsquerda}>
          <Text style={styles.textoCinza}>Não Permitir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoDireita}>
          <Text style={styles.textoRosa}>Permitir</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.containerBotaoNotificacao2}>
        <TouchableOpacity
          style={styles.botaoPraticar}
          onPress={() => trocarTela(TELAS.JOGO1)}
        >
          <Text style={styles.textoPraticar}>
            Lembre-me de Praticar
          </Text>
        </TouchableOpacity>
     </View>   
     

    </ImageBackground>
  );
}

  
  if (telaAtual === TELAS.JOGO1) {
    return (
      <ImageBackground
        source={require('./assets/jogo1.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.container}>
          <Text style={styles.pergunta}>
            Qual é a primeira letra do alfabeto?
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => verificarResposta('A', 'A', TELAS.JOGO2)}
          >
            <Text style={styles.textoBotaoJogo}>A</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => verificarResposta('B', 'A', TELAS.JOGO2)}
          >
            <Text style={styles.textoBotao}>B</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => verificarResposta('C', 'A', TELAS.JOGO2)}
          >
            <Text style={styles.textoBotao}>C</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    );
  }

 
  if (telaAtual === TELAS.JOGO2) {
    return (
      <ImageBackground
        source={require('./assets/jogo2.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.container}>
          <Text style={styles.pergunta}>
            Qual letra vem depois da A?
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => verificarResposta('C', 'B', TELAS.JOGO3)}
          >
            <Text style={styles.textoBotao}>C</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => verificarResposta('B', 'B', TELAS.JOGO3)}
          >
            <Text style={styles.textoBotao}>B</Text>s
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => verificarResposta('D', 'B', TELAS.JOGO3)}
          >
            <Text style={styles.textoBotao}>D</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    );
  }

 
  if (telaAtual === TELAS.JOGO3) {
    return (
      <ImageBackground
        source={require('./assets/jogo3.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.container}>
          <Text style={styles.tituloJogo}>
            🎉 Parabéns!
          </Text>

          <Text style={styles.textoFinal}>
            Você concluiu o desafio e desbloqueou o Alfabeto em Libras.
          </Text>

          <TouchableOpacity
            style={styles.botao}
            onPress={() => setTelaAtual(TELAS.ALFABETO)}
          >
            <Text style={styles.textoBotao}>
              Ver Alfabeto
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    );
  }

  
  if (telaAtual === TELAS.ALFABETO) {
    return (
      <ImageBackground
        source={require('./assets/alfabeto.png')}
        style={styles.background}
        resizeMode="contain"
      >
        <View style={styles.containerBottom}>
          <TouchableOpacity
            style={styles.botaoAlfabeto}
            onPress={() => setTelaAtual(TELAS.JOGO1)}
          >
            <Text style={styles.textoBotao}>
              Próximo Nível
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    );
  }

  return null;
}

