import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';
import { FavoritesContext } from '../context/FavoritesContext';

const Header = ({ like, handleLike, item, title, navigation }) => {
    const fonts = useFont();
    const { isFavorite } = useContext(FavoritesContext);

  return (
    <View style={[styles.container, {justifyContent: like ? 'space-between' : 'center'}]}>
      <View></View>
      <View style={styles.wrapperButton}>
        <TouchableOpacity onPress={() => {navigation.goBack()}} 
          style={styles.button}>
          <Image source={require('../../assets/elements/back.png')} style={styles.image} />
        </TouchableOpacity>
      </View> 
        <Text style={[styles.title, { fontFamily: fonts.regular }]}>{title}</Text>
        {like &&
        <TouchableOpacity onPress={handleLike} style={styles.like}>
          {isFavorite(item) ? 
            <Image source={require('../../assets/elements/onLike.png')} resizeMode="contain" />
            :
            <Image source={require('../../assets/elements/like.png')} resizeMode="contain" />
          }
        </TouchableOpacity>
        }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginBottom: 40,

  },
  wrapperButton: {
    position: 'absolute',
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  button: {
    padding: 5,
    // marginRight: 20,
  },
  image: {
    resizeMode: 'contain',
  },
  containerTitle: {
    marginRight: 10, 
  },
  text: {
    fontSize: 45,
    color: '#4EABFF',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    alignItems: 'center',
    textTransform: 'uppercase',
  },
});

export default Header;
