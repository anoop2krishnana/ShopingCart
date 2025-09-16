import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';

type Product = {
  id: number;
  name: string;
  price: number;
  rating?: string;
  imageUrl?: string;
  description?: string;
};

export default function ProductList() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    NetInfo.fetch().then(state => {
      if (!mounted) return;
      if (!state.isConnected) {
        setError('No Internet Connection');
        setLoading(false);
        return;
      }

      fetch('https://api.npoint.io/866592d4df655060f42c')
        .then(r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then(data => {
          if (!mounted) return;
          setProducts(data);
        })
        .catch(err => {
          if (!mounted) return;
          setError(err.message || 'Unknown error');
        })
        .finally(() => {
          if (!mounted) return;
          setLoading(false);
        });
    });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{fontSize: 16}}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={products || []}
      keyExtractor={item => String(item.id)}
      contentContainerStyle={{padding: 12}}
      renderItem={({item}) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() =>
            // @ts-ignore
            navigation.navigate('ProductDetail', {product: item})
          }>
            <Image
            source={{uri: item.imageUrl}}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
            <Text style={styles.rating}>⭐ {item.rating}</Text>
            <Text style={styles.priceRed}>${item.price}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    elevation: 2,
  },
  image: {width: 80, height: 80, borderRadius: 6, backgroundColor: '#eee'},
  info: {flex: 1, paddingLeft: 12, justifyContent: 'center'},
  name: {fontSize: 16, fontWeight: '600'},
  price: {marginTop: 4, color: '#333'},
  rating: {marginTop: 4, color: '#666'},
  desc: {marginTop: 6, color: '#555'},
  priceRed: {marginTop: 6, color: 'red', fontWeight: '700'},
});
