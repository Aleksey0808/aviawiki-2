import React, { useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import LinearGradient from 'react-native-linear-gradient';
import { FavoritesContext } from '../context/FavoritesContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const FavoritesScreen = ({ navigation }) => {
  const fonts = useFont();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);

  const handleFavoriteToggle = (aircraft) => {
    if (isFavorite(aircraft.id)) {
      removeFavorite(aircraft.id);
    } else {
      addFavorite(aircraft);
    }
  };

  const renderFavorite = ( item ) => {
    if (!item || !item.id) return null; 
    return (
      <View
        key={item.id}
        style={styles.card}
      >
        <View style={styles.wrapperImage}>
          <Image source={item.image} style={styles.image} resizeMode="contain" />
          <Image
            source={require('../../assets/elements/bg.png')}
            style={styles.bg}
            resizeMode="contain"
          />
        </View>
        <TouchableOpacity
          onPress={() => handleFavoriteToggle(item)}
          style={styles.like}
        >
          <Image
            source={
              isFavorite(item.id)
                ? require('../../assets/elements/onLike.png')
                : require('../../assets/elements/like.png')
            }
            style={styles.likeImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={[styles.name, { fontFamily: fonts.regular }]}>{item.name}</Text>
        <Text style={[styles.subtitle, { fontFamily: fonts.regular }]}>{item.subtitle}</Text>
        <View style={styles.characteristicsWrapper}>
          <View style={styles.characteristicsItem}>
            <Image source={require('../../assets/elements/air.png')} resizeMode="contain" />
            <Text style={[styles.characteristics, { fontFamily: fonts.regular }]}>{item.Specifications.TopSpeed}</Text>
          </View>
          <View style={styles.characteristicsItem}>
            <Image source={require('../../assets/elements/speed.png')} resizeMode="contain" />
            <Text style={[styles.characteristics, { fontFamily: fonts.regular }]}>{item.Specifications.Range}</Text>
          </View>
          <View style={styles.characteristicsItem}>
            <Image source={require('../../assets/elements/wheel.png')} resizeMode="contain" />
            <Text style={[styles.characteristics, { fontFamily: fonts.regular }]}>{item.Specifications.Crew}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Detailis', { item, title: item.name })} style={styles.detail}>
          <Image source={require('../../assets/elements/detailMin.png')}  />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <LinearGradient colors={['#535353', '#000000']} style={styles.linearGradient}>
      <SafeAreaView style={styles.container}>
        <Header navigation={navigation} title="Favorites" />
      {favorites.length === 0 ? (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { fontFamily: fonts.regular }]}>
          No favorites added yet.
        </Text>
      </View>
    ) : (
      <ScrollView contentContainerStyle={styles.list}>
        {favorites.map((item) => renderFavorite(item))}
  </ScrollView>
)}
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  list: {
    padding: 10,
    flexDirection: 'row',
    flexWrap: 'wrap', 
    justifyContent: 'flex-start', 
    alignItems: 'flex-start', 
  },
  card: {
    width: (width - 40) / 2,
    height: 300,
    borderWidth: 1,
    borderColor: '#535353',
    borderRadius: 10,
    padding: 10,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'space-between', 
  },
  wrapperImage: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',

  },
  image: {
    zIndex: 999,
    width: 220,
  },
  bg: {
    position: 'absolute',
  },
  name: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 8,
    color: '#D50000',
    textAlign: 'center',
    marginVertical: 4,
  },
  detail: {
    marginTop: 8,
  },
   characteristicsWrapper: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  characteristicsItem: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  characteristics: {
    fontSize: 12,
    color: '#fff',
  },
  like: {
    position: 'absolute',
    top: 5,
    right: 5,
    padding: 5,
    zIndex: 999,
  },
  likeImage: {
    width: 20,
    height: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
  },
});

export default FavoritesScreen;