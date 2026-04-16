import { useRouter } from 'expo-router';
import { Text, View, StyleSheet, Pressable,  } from 'react-native';


const BotaoVazado = () => {
    const router = useRouter();
    
  return (
    <View style={estilos.view}>
        <Pressable onPress={() => router.navigate('/gerenciar-perfis')}>
      <Text style={estilos.texto}>Gerenciar Perfis</Text>
        </Pressable>
    </View>
  );
};

const estilos = StyleSheet.create({
  texto: {
    color: '#999999',
    fontSize: 20,
    letterSpacing: 4,
  },
  view: {
    borderStyle: 'solid',
    borderWidth: 2,
    borderColor: '#999999',
    paddingVertical: 10,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
});

export default BotaoVazado;
