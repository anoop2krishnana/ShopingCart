/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useState} from 'react';
import {StatusBar, Platform, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {CartProvider, useCart} from './src/context/CartContext';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import {createNativeStackNavigator, NativeStackNavigationProp} from '@react-navigation/native-stack';
import ProductList from './src/screens/ProductList';
import ProductDetail from './src/screens/ProductDetail';
import Profile from './src/screens/Profile';
import Cart from './src/screens/Cart';
import Icon from 'react-native-vector-icons/MaterialIcons';

type RootStackParamList = {
  ProductList: undefined;
  ProductDetail: {product: any} | undefined;
  Profile: undefined;
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function HeaderRight() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {count} = useCart();

  return (
    <View style={{flexDirection: 'row'}}>
      <TouchableOpacity onPress={() => navigation.navigate('Profile') } style={{marginRight: 12}}>
        <Icon name="person" size={22} color="#000" />
      </TouchableOpacity>
      <View style={styles.iconButtonWrapper}>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.iconButton}>
          <Icon name="shopping-cart" size={22} color="#000" />
        </TouchableOpacity>
        {count > 0 && (
          <View style={styles.badge} pointerEvents="none">
            <Text style={styles.badgeText}>{count}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <CartProvider>
      <SafeAreaProvider>
        <StatusBar barStyle={Platform.OS === 'ios' ? 'dark-content' : 'dark-content'} />
        <NavigationContainer>
          <Stack.Navigator initialRouteName="ProductList">
            <Stack.Screen
              name="ProductList"
              component={ProductList}
              options={{
                title: 'Products',
                headerRight: () => <HeaderRight />,
              }}
            />
            <Stack.Screen name="ProductDetail" component={ProductDetail} options={{title: 'Product Detail'}} />
            <Stack.Screen name="Profile" component={Profile} options={{title: 'Profile Page'}} />
            <Stack.Screen name="Cart" component={Cart} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -8,
    top: -8,
    backgroundColor: 'red',
    borderRadius: 12,
    width: 20,
    height: 20,
    padding: 0,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
    elevation: 4,
  },
  badgeText: {color: '#fff', fontSize: 11, fontWeight: '700'},
  iconButtonWrapper: {marginRight: 6, width: 36, height: 36, alignItems: 'center', justifyContent: 'center', overflow: 'visible'},
  iconButton: {width: 36, height: 36, alignItems: 'center', justifyContent: 'center'},
});

