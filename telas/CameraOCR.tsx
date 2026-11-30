import {StyleSheet, ScrollView, View, Text, TouchableOpacity, Linking} from 'react-native';
import {Camera, useCameraDevice, useCameraPermission, useFrameOutput, CommonResolutions} from 'react-native-vision-camera';
import { useTextRecognition } from 'react-native-vision-camera-mlkit';
import { scheduleOnRN } from 'react-native-worklets';
import { useState, useRef } from 'react';

import { estilos } from '../componentes/estilos';
import { MudarTela } from '../App';

type CameraOCRProps = {
    mudarTela:MudarTela;
}

export default function CameraOCR({mudarTela}:CameraOCRProps){
    const dispositivo = useCameraDevice('back');

    const {
        hasPermission,
        requestPermission,
        canRequestPermission
    } = useCameraPermission();

    const [textoReconhecido, DefTextoReconhecido] = useState('');
    const [pedidos, DefPedidos] = useState<string[]>([]);

    const pedidoCandidatoRef = useRef('');
    const repeticoesPedidoRef = useRef(0);

    const { textRecognition } = useTextRecognition({language:'LATIN'});

    const numeroWhatsapp = '5521994072150';

    function AtualizarBlocos(blocos:string[]){
        const textoCompleto = blocos.join(' ').replace(/\s+/g, ' ');

        const padroes = [
            /\bPEDIDO\s+(\d{1,4})\b/i,
            /\bPEDIDO\s*:\s*#\s*(\d{4})\b/i,
        ];

        let numeroEncontrado = '';

        for(const padrao of padroes){
            const resultado = textoCompleto.match(padrao);

            if (resultado){
                numeroEncontrado = resultado[1];
                break;
            }
        }

        if(!numeroEncontrado){
            return;
        }

        if(numeroEncontrado === pedidoCandidatoRef.current){
            repeticoesPedidoRef.current++;
        } else {
            pedidoCandidatoRef.current = numeroEncontrado;
            repeticoesPedidoRef.current = 1;
        }

        if(repeticoesPedidoRef.current >= 2) {
            DefTextoReconhecido(numeroEncontrado);
        }
    }

    function AdicionarNumero(){
        if(!textoReconhecido){
            return;
        }

        DefPedidos(pedidosAtuais => {
            if(pedidosAtuais.includes(textoReconhecido)){
                return pedidosAtuais;
            }

            return [...pedidosAtuais, textoReconhecido];
        });
    }

    async function EnviarWhatsapp(){
        if(pedidos.length === 0){
            return;
        }

        const listaPedidos = pedidos.map((numero, index) =>
            `${index + 1} ) - Pedido:  ${numero} ✔️`
        ).join('\n');

        const mensagem = 
        `Olá! 👋 Segue a lista dos pedidos escaneados: 📝
        
        ${listaPedidos}

        Total de pedidos: ${pedidos.length} 📍.

        _Pedidos com 4 dígitos são geralmente feitos em aplicativos._

         _*Mensagem enviada pelo sistema de leitura de comandas. 🖥️*_
        `
        .split('\n')
        .map(linha => linha.trim())
        .join('\n')
        .trim();

        const texto = encodeURIComponent(mensagem);

        await Linking.openURL(
            `https://wa.me/${numeroWhatsapp}?text=${texto}`
        );
    }

    const quadroSaida = useFrameOutput({
        targetResolution: CommonResolutions.HD_16_9,
        pixelFormat:'yuv',

        onFrame(frame){
            'worklet';

            try {
                if (!textRecognition) {
                    return;
                }

                const resultado = textRecognition(frame, {
                    outputOrientation: 'portrait',
                });

                if (resultado?.blocks && resultado.blocks.length > 0){
                    const blocos = resultado.blocks.map(bloco => bloco.text);
                    scheduleOnRN(AtualizarBlocos, blocos);
                }
            } catch (erro) {
                // Evita que uma falha pontual em um frame feche o aplicativo
            } finally {
                frame.dispose();
            }
        }
    });

    async function SolicitarPermissao(){
        await requestPermission();
    }

    if (!hasPermission){
        return (
            <View>
                <Text>Permissão da camera</Text>
                <Text>Precisamos acessar a camera para continuar.</Text>

                {canRequestPermission ? (
                    <TouchableOpacity onPress={SolicitarPermissao}>
                        <Text>Permitir camera</Text>
                    </TouchableOpacity>
                ) : (
                    <Text>A permissão foi negada. Habilite o acesso pelas configurações do aplicativo.</Text>
                )}
            </View>
        );
    }

    if (dispositivo == null) {
        return (
            <View>
                <Text>Nenhuma camera encontrada</Text>
            </View>
        );
    }

    return(
        <View style={estilos.tela}>
            <View style={{marginTop:'3%'}}>
                <Text style={[estilos.subtitulo]}>Camera OCR</Text>
            </View>
            <View style={{width:'90%', aspectRatio:4/3, marginTop:'2%', marginHorizontal:'auto', overflow:'hidden', justifyContent:'center', alignItems:'center', borderRadius:10}}>
                <Camera style={StyleSheet.absoluteFill} device={dispositivo} isActive={true} implementationMode='compatible' outputs={[quadroSaida]} constraints={[{resolutionBias: quadroSaida}]}/>
                <View style={estilos.mira}>
                    <View style={[estilos.quina, estilos.topoEsquerdo]}></View>
                    <View style={[estilos.quina, estilos.topoDireito]}></View>
                    <View style={[estilos.quina, estilos.baseDireita]}></View>
                    <View style={[estilos.quina, estilos.baseEsquerda]}></View>
                </View>
            </View>
            <ScrollView>
                <View style={{marginTop:'3%', marginHorizontal:'auto'}}>
                    <Text style={[estilos.rotulo, {textAlign:'center', fontSize:26, marginBottom:'5%'}]}>{textoReconhecido ? `PEDIDO - ${textoReconhecido}` : 'Aguardando pedido...'}</Text>

                    {pedidos.length > 0 ? (
                        pedidos.map((numero, index) => (
                            <Text key={index} style={[estilos.paragrafo, {textAlign:'center'}]}>
                                PEDIDOS - {numero}
                            </Text>
                        ))
                    ) : (
                        <Text style={[estilos.paragrafo, {textAlign:'center'}]}>
                            Nenhum pedido adicionado
                        </Text>
                    )}

                    <TouchableOpacity style={[estilos.btn_padrao, {marginTop:'20%', marginHorizontal:'auto'}]} onPress={AdicionarNumero}>
                        <Text style={estilos.rotulo}>Adicionar numero</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[estilos.btn_padrao, {marginTop:'5%', marginHorizontal:'auto'}]} onPress={EnviarWhatsapp}>
                        <Text style={estilos.rotulo}>Enviar pedidos</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[estilos.btn_padrao, {marginTop:'25%', marginBottom:'25%', marginHorizontal:'auto'}]} onPress={() => mudarTela('Inicio')}>
                        <Text style={estilos.rotulo}>Voltar ⬅</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}