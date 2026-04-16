import { Text, View, StyleSheet, FlatList } from 'react-native';
import BotaoVazado from './BotaoVazado';
import CardPerfil from './CardPerfil';

type CardPerfilType = {
  id: string;
  nome: string;
  fotoUri: string;
};

type SelecaoPerfilType = {
  listaDePerfis: CardPerfilType[];
};

const SelecaoPerfil = ({ listaDePerfis }: SelecaoPerfilType) => {
  return (
    <View style={estilos.view}>
      <Text style={estilos.titulo}>Quem está assistindo?</Text>
      
      {}
      <View style={estilos.listaContainer}>
        <FlatList
          numColumns={3}
          columnWrapperStyle={estilos.flatListColunar}
          data={listaDePerfis}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CardPerfil nome={item.nome} fotoUri={item.fotoUri}  />
          )}
        />
      </View>
      
      <BotaoVazado />
    </View>
  );
};

const estilos = StyleSheet.create({
  view: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-evenly',
    backgroundColor: '#000',
  },
  flatListColunar: {
    gap: 15,
    justifyContent: 'center',
    marginBottom: 15,
  },
  titulo: {
    fontSize: 30,
    fontWeight: '400',
    color: 'white',
    textAlign: 'center',
    marginVertical: 20,
  },
  listaContainer: {
    flex: 1,
    justifyContent: 'center',
  }
});

export default SelecaoPerfil;
