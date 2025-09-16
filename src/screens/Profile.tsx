import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {launchCamera, launchImageLibrary, CameraOptions} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';

const STORAGE_KEY = '@profile_image_uri';

const MENU_ITEMS = [
  {title: 'Account', subtitle: 'Manage your account'},
  {title: 'Orders', subtitle: 'Orders History'},
  {title: 'Addresses', subtitle: 'Your saved addresses'},
  {title: 'Saved Cards', subtitle: 'Your saved cards'},
  {title: 'Settings', subtitle: ''},
  {title: 'Help Center', subtitle: ''},
];

export default function Profile() {
  const [avatar, setAvatar] = useState<string | null>(null);
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(uri => {
      if (uri) setAvatar(uri);
    });
  }, []);

  async function saveUri(uri: string) {
    setAvatar(uri);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, uri);
    } catch (e) {}
  }

  function openCamera() {
    const options: CameraOptions = {mediaType: 'photo', saveToPhotos: true};
    launchCamera(options, response => {
      if (response.didCancel) return;
      if (response.errorCode) {
        if (response.errorCode === 'permission') {
          Alert.alert('Permission denied', 'Camera permission was denied.');
        } else {
          Alert.alert('Error', response.errorMessage || 'Could not open camera');
        }
        return;
      }
      const uri = response.assets && response.assets[0] && response.assets[0].uri;
      if (uri) saveUri(uri);
    });
  }

  function openLibrary() {
    launchImageLibrary({mediaType: 'photo'}, response => {
      if (response.didCancel) return;
      if (response.errorCode) {
        Alert.alert('Error', response.errorMessage || 'Could not open library');
        return;
      }
      const uri = response.assets && response.assets[0] && response.assets[0].uri;
      if (uri) saveUri(uri);
    });
  }

  function onEditAvatar() {
    Alert.alert('Update profile picture', 'Choose an option', [
      {text: 'Camera', onPress: openCamera},
      {text: 'Photo library', onPress: openLibrary},
      {text: 'Cancel', style: 'cancel'},
    ]);
  }

  // keep edit button inside the screen (right side of name)

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        {avatar ? (
          <Image source={{uri: avatar}} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, {backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center'}]}>
            <Text style={{fontSize: 28, color: '#666'}}>U</Text>
          </View>
        )}

        <View style={styles.infoCol}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>Your Name</Text>
            <TouchableOpacity onPress={onEditAvatar} style={styles.inlineEdit}>
              <Icon name="edit" size={18} color="#000" />
            </TouchableOpacity>
          </View>
          <Text style={styles.email}>Test123@email.com</Text>
        </View>
      </View>

      <FlatList
        data={MENU_ITEMS}
        keyExtractor={item => item.title}
        renderItem={({item}) => (
          <View style={styles.menuItem}>
            <View>
              <Text style={styles.menuText}>{item.title}</Text>
              {item.subtitle ? <Text style={styles.menuSubtitle}>{item.subtitle}</Text> : null}
            </View>
            <Icon name="chevron-right" size={20} color="#888" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
  headerRow: {flexDirection: 'row', padding: 16, alignItems: 'center'},
  avatar: {width: 72, height: 72, borderRadius: 36, backgroundColor: '#eee'},
  infoCol: {flex: 1, marginLeft: 12},
  nameRow: {flexDirection: 'row', alignItems: 'center'},
  name: {fontSize: 18, fontWeight: '700', marginRight: 8},
  inlineEdit: {padding: 6},
  email: {color: '#666', marginTop: 4},
  menuItem: {padding: 16, flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#f0f0f0'},
  menuText: {fontSize: 16},
  menuSubtitle: {fontSize: 12, color: '#666', marginTop: 4},
});
