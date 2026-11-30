import { StyleSheet, ScrollView, View, TouchableOpacity, Text } from 'react-native';

import { estilos } from '../componentes/estilos';
import type { MudarTela } from '../App';

type Esqueci_minha_senhaProps = {
    mudarTela:MudarTela;
}

export default function Esqueci_minha_senha({mudarTela}:Esqueci_minha_senhaProps){
  return(
    <View style={estilos.tela}>
      <ScrollView>
        <Text style={estilos.paragrafo}>Esqueci minha senha</Text>

        <TouchableOpacity style={[estilos.btn_padrao, {marginHorizontal:'auto', marginTop:'15%'}]} onPress={() => mudarTela('Cadastro')}>
          <Text style={estilos.rotulo}>Voltar ⬅</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}