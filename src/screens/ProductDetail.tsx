import React, {useLayoutEffect} from 'react';
import {View, Text, Image, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {RouteProp, useRoute, useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useCart} from '../context/CartContext';

type RouteParams = {
  ProductDetail: {product: any};
};

export default function ProductDetail() {
  const route = useRoute<RouteProp<RouteParams, 'ProductDetail'>>();
  const {product} = route.params || {};
  const navigation = useNavigation();
  const {isSaved, toggle} = useCart();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: product?.name ?? 'Product Detail',
      headerRight: () => (
        <TouchableOpacity onPress={() => toggle(product)} style={{marginRight: 12}}>
          <Icon name={isSaved(product?.id) ? 'favorite' : 'favorite-border'} size={22} color={isSaved(product?.id) ? 'red' : '#000'} />
        </TouchableOpacity>
      ),
    });
  }, [navigation, product, isSaved(product?.id)]);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>No product</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{padding: 16}}>
      <Image source={{uri: product.imageUrl}} style={styles.image} />
      <View style={styles.titleRow}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.headerRating}>⭐ {product.rating}</Text>
      </View>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  image: {width: '100%', height: 300, borderRadius: 8, backgroundColor: '#eee'},
  name: {fontSize: 20, fontWeight: '700', marginTop: 12},
  titleRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12},
  headerRating: {fontSize: 16, color: '#666'},
  price: {fontSize: 18, color: 'red', marginTop: 8},
  sectionTitle: {fontSize: 16, fontWeight: '700', color: '#000', marginTop: 12},
  rating: {marginTop: 6, color: '#666'},
  desc: {marginTop: 8, color: '#444', lineHeight: 18},
});
