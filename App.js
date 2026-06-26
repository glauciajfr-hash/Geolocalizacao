import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function App() {
  const mapRef = useRef(null);

  const TUPA = {
    latitude: -21.9347,
    longitude: -50.5138,
  };

  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [nomeLocal, setNomeLocal] = useState('');
  const [mapType, setMapType] = useState('standard');

  const [localAtual, setLocalAtual] = useState(TUPA);
  const [favoritos, setFavoritos] = useState([]);

  const irParaLocal = () => {
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lng)) {
      alert('Coordenadas inválidas');
      return;
    }

    const novoLocal = {
      latitude: lat,
      longitude: lng,
    };

    setLocalAtual(novoLocal);

    mapRef.current?.animateToRegion({
      ...novoLocal,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });
  };

  const salvarFavorito = () => {
    if (!nomeLocal) {
      alert('Digite um nome para o local');
      return;
    }

    const novoFavorito = {
      id: Date.now().toString(),
      nome: nomeLocal,
      coordenadas: localAtual,
    };

    setFavoritos([...favoritos, novoFavorito]);
    setNomeLocal('');
  };

  const voltarTupa = () => {
    setLocalAtual(TUPA);

    mapRef.current?.animateToRegion({
      ...TUPA,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });
  };

  return (
    <View style={styles.container}>

      <MapView
        ref={mapRef}
        style={styles.map}
        mapType={mapType}
        initialRegion={{
          ...TUPA,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker coordinate={localAtual} />
      </MapView>

      {/* COORDENADAS ATUAIS */}
      <Text style={styles.coords}>
        Latitude: {localAtual.latitude} | Longitude: {localAtual.longitude}
      </Text>

      {/* INPUTS */}
      <TextInput
        placeholder="Latitude"
        value={latitude}
        onChangeText={setLatitude}
        style={styles.input}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Longitude"
        value={longitude}
        onChangeText={setLongitude}
        style={styles.input}
        keyboardType="numeric"
      />

      <Button title="Ir para local" onPress={irParaLocal} />

      {/* NOME DO LOCAL */}
      <TextInput
        placeholder="Nome do local"
        value={nomeLocal}
        onChangeText={setNomeLocal}
        style={styles.input}
      />

      <Button title="Salvar favorito" onPress={salvarFavorito} />

      {/* BOTÕES EXTRAS */}
      <View style={styles.row}>
        <Button title="Voltar para Tupã" onPress={voltarTupa} />

        <Button
          title="Tipo Mapa"
          onPress={() =>
            setMapType(prev =>
              prev === 'standard'
                ? 'satellite'
                : prev === 'satellite'
                ? 'hybrid'
                : 'standard'
            )
          }
        />
      </View>

      {/* LISTA FAVORITOS */}
      <FlatList
        data={favoritos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setLocalAtual(item.coordenadas);
              mapRef.current?.animateToRegion({
                ...item.coordenadas,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              });
            }}
            style={styles.favItem}
          >
            <Text>⭐ {item.nome}</Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  map: {
    height: 300,
  },

  input: {
    borderWidth: 1,
    margin: 5,
    padding: 8,
    borderRadius: 5,
  },

  coords: {
    textAlign: 'center',
    margin: 5,
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },

  favItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
});