import { StyleSheet, ScrollView, View, Text, TextInput,TouchableOpacity, Image, Alert} from 'react-native';
import React, { useState, useRef } from 'react';
import { supabase } from "../componentes/supabase";

import { estilos } from '../componentes/estilos';
import type { MudarTela } from '../App';

type CadastroProps = {
    mudarTela:MudarTela;
}

export default function Cadastro({mudarTela}:CadastroProps) {
  const [email, DefEmail] = useState('');
  const [password, DefSenha] = useState('');

  const emailRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const senhaRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  {/*________Cria o cadastro*/}
  async function cadastrar() {
    if(password.length < 6){
      Alert.alert('Sua senha deve conter ao mínimo 6 caracteres.');
      return;
    }

    const {
      data: {session},
      error
    } = await supabase.auth.signUp({email, password});

    if (error){
      Alert.alert('Email ou senha não são validos.');
      return;
    }

    if (!session){
      Alert.alert('Confirme o cadastro no seu email.');
    }
  }

  {/*________Inicia a sessao*/}
  
async function conectar() {
  if (!email.trim() || !password) {
    Alert.alert('Atenção', 'Preencha o email e a senha.');
    return;
  }

  try {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      console.log('Erro Supabase:', error.message, error.status);

      if (error.message === 'Invalid login credentials') {
        Alert.alert('Login inválido', 'Verifique seu email e sua senha.');
      } else if (error.message === 'Email not confirmed') {
        Alert.alert('Email não confirmado', 'Confirme seu cadastro pelo email.');
      } else {
        Alert.alert(
          'Não foi possível entrar',
          `Ocorreu um problema na autenticação.\nDetalhes: ${error.message}`
        );
      }

      return;
    }

    Alert.alert('Sucesso', 'Conectado com sucesso.');
    mudarTela('Inicio');

  } catch (erro) {
    console.log('Erro de conexão:', erro);

    Alert.alert(
      'Erro de conexão',
      'Não foi possível acessar o servidor. Verifique sua internet e tente novamente.'
    );
  }
}


  return(
    <View style={estilos.tela}>
      <ScrollView>
        {/*________Cabecalho*/}
        <View style={{width:'90%', marginTop:'40%', marginHorizontal:'auto', aspectRatio:'1/0.4', gap:'5%'}}>
          <Text style={estilos.subtitulo}>BEM-VINDO DE VOLTA</Text>
          <Text style={estilos.titulo}>Entre na sua conta</Text>
          <Text style={estilos.paragrafo}>Acesse seu espaço e volte a produzir.</Text>
        </View>

        {/*________Formulario*/}
        <View style={{ width:'90%', marginTop:'5%', marginHorizontal:'auto'}}>
          
            {/*________Email*/}
          <View>
            <TouchableOpacity onPress={() => emailRef.current?.focus()}>
              <Text style={estilos.rotulo}>Email</Text>
            </TouchableOpacity>
            <TextInput ref={emailRef} style={estilos.cx_texto} onChangeText={(text) => DefEmail(text)} value={email}/>
          </View>
          
            {/*________Senha*/}
          <View>
            <TouchableOpacity onPress={() => senhaRef.current?.focus()}>
              <Text style={estilos.rotulo}>Senha</Text>
            </TouchableOpacity>
            <TextInput ref={senhaRef} style={estilos.cx_texto} onChangeText={(text) => DefSenha(text)} value={password}/>
          </View>
        </View>

        {/*________Esqueci minha senha*/}
        <View style={{flexDirection:'row-reverse', paddingRight:'5%', marginTop:'5%'}}>
          <TouchableOpacity onPress={() => mudarTela('Esqueci_minha_senha')}>
            <Text style={estilos.rotulo}>Esqueci minha senha</Text>
          </TouchableOpacity>
        </View>

        {/*________Botao Conectar*/}
        <TouchableOpacity style={[estilos.btn_padrao, {marginHorizontal:'auto', marginTop:'15%'}]} onPress={conectar}>
          <Text style={estilos.rotulo}>Conectar ⮕</Text>
        </TouchableOpacity>
        
        {/*________Botao Cadastrar*/}
        <TouchableOpacity style={[estilos.btn_padrao, {marginHorizontal:'auto', marginTop:'5%', backgroundColor:'rgb(97, 90, 180)'}]} onPress={cadastrar}>
          <Text style={estilos.rotulo}>Cadastrar usuário</Text>
        </TouchableOpacity>
      </ScrollView>

    </View>
  );
}