import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';


type CardPerfilType = {
  nome: string;
  fotoUri: string;

};

const CardPerfil = ({ nome, fotoUri }: CardPerfilType) => {
  const router = useRouter();

  return (
    <View style={estilos.card}>
      <Pressable onPress={() => router.navigate('/home')}>
        <Image style={estilos.foto} source={{ uri: fotoUri }} />
        <Text style={estilos.nome}>{nome}</Text>
      </Pressable>
    </View>
  );
};

const estilos = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: 10,
    width: 100,

  },
  nome: {
    color: '#ffffff',
  },
  foto: {
    borderRadius: 8,
    width: 100,
    height: 100,
    objectFit: 'cover',
  },
});

export default CardPerfil;
