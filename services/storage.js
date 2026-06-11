import AsyncStorage from '@react-native-async-storage/async-storage';

export const salvarUsuario = async (usuario) => {
  try {
    await AsyncStorage.setItem(
      'usuarios',
      JSON.stringify(usuario)
    );
  } catch (error) {
    console.log(error);
  }
};

export const obterUsuarios = async () => {
  try {
    const dados = await AsyncStorage.getItem('usuarios');

    return dados ? JSON.parse(dados) : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const removerUsuarios = async () => {
  await AsyncStorage.removeItem('usuarios');
};

import { salvarUsuario } from '../services/storage';

const cadastrar = async () => {
  const usuario = {
    email,
    senha
  };

  await salvarUsuario(usuario);
};
import { obterUsuarios } from '../services/storage';

const fazerLogin = async () => {
  const usuario = await obterUsuarios();

  if (
    usuario.email === email &&
    usuario.senha === senha
  ) {
    trocarTela(TELAS.APRESENTACAO1);
  }
};


export const salvarPerfil = async (dados) => {
  try {
    await AsyncStorage.setItem(
      'perfilUsuario',
      JSON.stringify(dados)
    );
  } catch (error) {
    console.log(error);
  }
};

export const carregarPerfil = async () => {
  try {
    const dados = await AsyncStorage.getItem('perfilUsuario');

    return dados ? JSON.parse(dados) : null;
  } catch (error) {
    console.log(error);
    return null;
  }
};

import { salvarPerfil } from '../services/storage';

const gravarDados = async () => {
  const perfil = {
    motivo,
    nivel,
    frequencia,
    meta,
    motivoSelecionado,
    nivelSelecionado,
    frequenciaSelecionada,
    metaSelecionada
  };

  await salvarPerfil(perfil);

  alert('Dados salvos!');
};