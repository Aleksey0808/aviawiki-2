import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import LinearGradient from 'react-native-linear-gradient';
import { FavoritesContext } from '../context/FavoritesContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const CategoryScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);
  const { category, title } = route.params;

const handleFavoriteToggle = (aircraft) => {
  if (isFavorite(aircraft.id)) {
    removeFavorite(aircraft.id);
  } else {
    addFavorite(aircraft); 
  }
};

  const [indices, setIndices] = useState(
    Object.keys(category).reduce((acc, key) => {
      acc[key] = 0;
      return acc;
    }, {})
  );

  const handlePrev = (catKey, length) => {
    setIndices((prev) => ({
      ...prev,
      [catKey]: (prev[catKey] - 1 + length) % length,
    }));
  };

  const handleNext = (catKey, length) => {
    setIndices((prev) => ({
      ...prev,
      [catKey]: (prev[catKey] + 1) % length,
    }));
  };

  return (
    <LinearGradient colors={['#535353', '#000000']} style={styles.linearGradient}>
      <SafeAreaView style={styles.container}>
        <Header navigation={navigation} title={title} />
        <FlatList
          data={Object.entries(category)} 
          keyExtractor={([key]) => key}
          renderItem={({ item }) => {
            const [catKey, items] = item;
            const current = items[indices[catKey]];
            return (
              <>
               <Text style={[styles.categoryTitle, { fontFamily: fonts.regular }]}>
                  {catKey.toUpperCase()}
                </Text>
              <View style={styles.categoryBlock}>
                  <TouchableOpacity onPress={() => handlePrev(catKey, items.length)}>
                    <Image source={require('../../assets/elements/left.png')} style={styles.arrow} />
                  </TouchableOpacity>
                <View style={styles.cardWrapper}>
                  <View style={styles.card}>
                    <TouchableOpacity onPress={() => handleFavoriteToggle(current)} style={styles.like}>
                      {isFavorite(current.id) ? 
                        <Image source={require('../../assets/elements/onLike.png')} resizeMode="contain" />
                        :
                        <Image source={require('../../assets/elements/like.png')} resizeMode="contain" />
                        }
                     </TouchableOpacity>
                    <View style={styles.wrapperImage}>
                      <Image source={current.image} style={styles.image} resizeMode="contain" />
                      <Image source={require('../../assets/elements/bg.png')} style={styles.bg} resizeMode="contain" />
                    </View>
                    <Text style={[styles.name, { fontFamily: fonts.regular }]}>{current.name}</Text>
                    <Text style={[styles.tags, { fontFamily: fonts.regular }]}>{current.subtitle}</Text>
                    <View style={styles.characteristicsWrapper}>
                      <View style={styles.characteristicsItem}>
                        <Image source={require('../../assets/elements/air.png')} resizeMode="contain" />
                        <Text style={[styles.characteristics, { fontFamily: fonts.regular }]}>{current.Specifications.TopSpeed}</Text>
                      </View>
                      <View style={styles.characteristicsItem}>
                        <Image source={require('../../assets/elements/speed.png')} resizeMode="contain" />
                        <Text style={[styles.characteristics, { fontFamily: fonts.regular }]}>{current.Specifications.Range}</Text>
                      </View>
                      <View style={styles.characteristicsItem}>
                        <Image source={require('../../assets/elements/wheel.png')} resizeMode="contain" />
                        <Text style={[styles.characteristics, { fontFamily: fonts.regular }]}>{current.Specifications.Crew}</Text>
                      </View>
                    </View>
                  </View>

                  <TouchableOpacity onPress={() => navigation.navigate('Detailis', { item: current, title: catKey })} style={styles.detail}>
                    <Image source={require('../../assets/elements/detail.png')}  />
                  </TouchableOpacity>
                </View>
                  <TouchableOpacity onPress={() => handleNext(catKey, items.length)}>
                    <Image source={require('../../assets/elements/right.png')} style={styles.arrow} />
                  </TouchableOpacity>
              </View>
              </>
            );
          }}
        />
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
    padding: 20,
    justifyContent: 'center',
  },
  categoryBlock: { 
    marginBottom: 40,
    textAlign: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryTitle: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  cardWrapper: {
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#535353',
    padding: 10,
    marginHorizontal: 10,
  },
  arrow: {
  },
  card: {
    // maxHeight: 300,
    width: width * 0.6,
    // backgroundColor: '#1C1C1C',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    gap: 10,
  },
  wrapperImage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    zIndex: 999,
  },
  bg: {
    position: 'absolute',
  },
  name: {
    fontSize: 18,
    color: '#fff',
    marginTop: 10,
    alignItems: 'center',
  },
  tags: {
    fontSize: 12,
    color: '#D50000',
    marginTop: 10,
    alignItems: 'center',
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
  detail: {
    alignSelf: 'center', 
    marginTop: 10,
  },
  like: {
    position: 'absolute',
    top: 10,
    right: 10,
    padd: 20,
    zIndex: 1000,
  },
});

export default CategoryScreen;
