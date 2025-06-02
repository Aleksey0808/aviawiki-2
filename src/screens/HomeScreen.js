
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Image,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import LinearGradient from 'react-native-linear-gradient';
import { aircraftMilitary, aircraftCommercial } from '../data/aircraftData.js';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const [searchQuery, setSearchQuery] = useState(''); 
  const [filteredAircraft, setFilteredAircraft] = useState([]); 

  const allAircraft =  [...aircraftCommercial.boeing, ...aircraftCommercial.boeing2, ...aircraftMilitary.fighters, ...aircraftMilitary.bombers, ...aircraftMilitary.transport];

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredAircraft([]);
    } else {
      const filtered = allAircraft.filter((aircraft) =>
        aircraft.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredAircraft(filtered);
    }
  }, [searchQuery]);

  const renderAircraft = ({ item }) => (
    <TouchableOpacity
      style={styles.searchCard}
      onPress={() => navigation.navigate('Detailis', { item, title: item.name })}
    >
      <Image source={item.image} style={styles.searchImage} resizeMode="contain" />
      <Text style={[styles.searchName, { fontFamily: fonts.regular }]}>{item.name}</Text>
      <Text style={[styles.searchSubtitle, { fontFamily: fonts.regular }]}>{item.subtitle}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#535353', '#000000']} style={styles.linearGradient}>
      <SafeAreaView style={styles.container}>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search"
          color="#fff"
          placeholderTextColor="#6B8290"
        />
        
        <Text style={[styles.title, { fontFamily: fonts.regular }]}>CATEGORIES</Text>
        <View style={styles.rowButton}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Category', { category: aircraftCommercial, title: 'commercial' })}
            style={styles.nextButton}
          >
            <Image source={require('../../assets/home/commercial.png')} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Category', { category: aircraftMilitary, title: 'military' })}
            style={styles.nextButton}
          >
            <Image source={require('../../assets/home/military.png')} />
          </TouchableOpacity>
        </View>
        {searchQuery.trim() !== '' && filteredAircraft.length > 0 ? (
          <FlatList
            data={filteredAircraft}
            renderItem={renderAircraft}
            keyExtractor={(item) => item.id.toString()}
            style={styles.searchResults}
            numColumns={2}
          />
        ) : 
        <>
        <View style={styles.card}>
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>AIRCRAFT OF THE WEEK</Text>
          <Image style={styles.image} source={require('../../assets/home/aircraft.png')} />
        </View>
        <View style={styles.card}>
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>FEATURED AIRCRAFT</Text>
          <Image style={styles.image} source={require('../../assets/home/feature.png')} />
        </View>
        </>
      }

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
    alignItems: 'center',
  },
  searchInput: {
    backgroundColor: '#2B2B2B',
    borderRadius: 12,
    padding: 10,
    width: '100%',
    marginBottom: 10,
    color: '#333333',
    fontSize: 16,
  },
  searchResults: {
    marginTop: 20,
    width: '100%',
    marginBottom: 20,
  },
  searchCard: {
    width: (width - 60) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 10,
    margin: 5,
    alignItems: 'center',
  },
  searchImage: {
    width: 100,
    height: 60,
  },
  searchName: {
    fontSize: 16,
    color: '#fff',
    marginTop: 10,
    textAlign: 'center',
  },
  searchSubtitle: {
    fontSize: 12,
    color: '#D50000',
    marginTop: 5,
    textAlign: 'center',
  },
  noResults: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
  },
  title: {
    width: '100%',
    fontSize: 18,
    color: '#fff',
    marginTop: 20,
    textAlign: 'left',
  },
  rowButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 20,
  },
  image: {
    marginTop: 20,
  },
  card: {
    width: '100%',
    // padding: 10,
    // marginTop: 10,
    alignItems: 'center',
  },
});

export default HomeScreen;