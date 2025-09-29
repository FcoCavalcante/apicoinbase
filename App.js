import { StatusBar } from 'expo-status-bar';
import { Text, View, FlatList } from 'react-native';
import estilo from './src/components/estiloApp';
import { useState, useEffect } from 'react';

const fetchPrice = async (symbol) => {
  try {
    const response = await fetch(`https://api.coinbase.com/v2/prices/${symbol}-USD/spot`);
    const json = await response.json();
    return {
      id: symbol,
      name: symbol === 'BTC' ? 'Bitcoin' : 'Ethereum',
      price: json.data.amount,
    };
  } catch (error) {
    console.error(`Erro ao buscar ${symbol}:`, error);
    return null;
  }
};

const request = async (callback) => {
  const symbols = ['BTC', 'ETH'];
  const results = await Promise.all(symbols.map(fetchPrice));
  const filtered = results.filter(item => item !== null);
  callback(filtered);
};

export default function App() {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    request((data) => {
      setRegistros(data);
      console.log('Dados recebidos da Coinbase:', data);
    });
  }, []);

  return (
    <View style={estilo.container}>
      <Text style={estilo.superior}>Cotação BTC e ETH (Coinbase)</Text>

      {registros.length === 0 ? (
        <Text style={estilo.carregando}>Carregando dados...</Text>
      ) : (
        <FlatList
          data={registros}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={estilo.item}>
              <Text style={estilo.textItem}>Criptomoeda: {item.name}</Text>
              <Text style={estilo.textItem}>Preço: ${item.price}</Text>
            </View>
          )}
        />
      )}

      <StatusBar style="auto" />
    </View>
  );
}
