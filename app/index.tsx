import { View, StyleSheet, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import SelecaoPerfil from '../components/SelecaoPerfil';

type Usuario = {
  id: string;
  fotoUri: string;
  nome: string;
};

const estilos = StyleSheet.create({
  tela: {
    backgroundColor: 'black',
    paddingVertical: 150,
    gap: 5,
    flex: 1,
    alignItems: 'center',
  },
 
});

export default function App() {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState<Usuario[]>([]);

  const getUsers = async () => {
    try {
      const response = await fetch(
        'https://randomuser.me/api/?results=5&nat=br'
      );
      const json = await response.json();

      const usuarios = json.results.map((result: any) => {
        return {
          id: result.login.uuid,
          nome: result.name.first + ' ' + result.name.last,
          fotoUri: result.picture.medium,
        };
      });

      setData(usuarios);
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      
      const listapadrao: Usuario[] = [
        { id: '0', fotoUri: 'https://i.pravatar.cc/100?id=1', nome: 'Alexander' },
        { id: '1', fotoUri: 'https://i.pravatar.cc/100?id=2', nome: 'Goku' },
        { id: '2', fotoUri: 'https://i.pravatar.cc/100?id=3', nome: 'Karl' },
        { id: '3', fotoUri: 'https://i.pravatar.cc/100?id=4', nome: 'Ranger' },
        { id: '4', fotoUri: 'https://i.pravatar.cc/100?id=5', nome: 'Rambo' },
      ];
      setData(listapadrao);
    } 
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <View style={estilos.tela}>
      <SelecaoPerfil listaDePerfis={data} />
    </View>
  );
}

  


  
