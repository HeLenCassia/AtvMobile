import * as Device from 'expo-device';
//import { SafeAreaView } from 'react-native-safe-area-context';
//import axios from 'axios';
import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { Image, Button,ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native'
import { useState } from 'react';
//import { Button } from 'expo-router/build/react-navigation';

export default function HomeScreen() {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonImage, setPokemonImage] = useState('');

  const getPokemonData = () => {
  const endpoint = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;


  fetch(endpoint)
    .then( resposta => resposta.json())
    .then( json => {
      const pokemon = {
        name: json?.name,
        image: json?.sprites?.front_default
        //image: json.sprites.other['Official-atwork"].front_default']
        }
      setPokemonImage(pokemon.image)
      setPokemonName(pokemon.name)
    })
  }
  return (
        <View style = {styles.infos}>
          <Text>App de Pokémon por Nome</Text>
          <TextInput 
          //value = {pokemonName}
          //style = {styles.input}
          onChangeText = {(texto) => setPokemonName(texto)}
          placeholder = "Digite o nome do pokémon"
        />
        <Button
          //style = {styles.button}
          title = "Buscar"
          onPress = {() => getPokemonData()}
        />
          <Text style = {styles.title}>Pokémon: {pokemonName}</Text>
          <Image 
            source={{uri: pokemonImage}}
            style = {styles.image}
          />
          </View>
    );
}

const styles = StyleSheet.create({
  infos: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: Spacing.five,
  },
  title: {
    textAlign: 'center',
  },
  image: {
    height: 200,
    width: 200,
  },
  //input: {
  // borderColor: "#00000",
  //}
});
