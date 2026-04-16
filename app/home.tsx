import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function Gerenciar() {
    const router = useRouter();
    return (
        <View style={estilos.tela}>
            <Pressable onPress={() => router.navigate('/conta')}>
                <Text style={estilos.texto}>Vai para a Conta. !</Text>
            </Pressable>
            <Pressable onPress={() => router.navigate('/')}>
                <Text style={estilos.texto}>Volta ao index !</Text>
            </Pressable>
        </View>
    );
}

const estilos = StyleSheet.create({
    tela: {
        backgroundColor: 'black',
        fontSize: 100,
        paddingVertical: 5,
        gap: 5,
        flex: 1,
    },

    texto: {
        color: 'green',
        fontSize: 60,
    },
});