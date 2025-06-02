import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import LinearGradient from 'react-native-linear-gradient';
import { FavoritesContext } from '../context/FavoritesContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const DetailisScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const { addFavorite, removeFavorite, isFavorite } = useContext(FavoritesContext);
  const { item, title } = route.params;

  const handleFavoriteToggle = (aircraft) => {
    if (isFavorite(aircraft.id)) {
      removeFavorite(aircraft.id);
    } else {
      addFavorite(aircraft);
    }
  };

  return (
    <LinearGradient colors={['#535353', '#000000']} style={styles.linearGradient}>
      <SafeAreaView style={styles.container}>
        <Header navigation={navigation} title={title} item={item.id} like={true} handleLike={() => handleFavoriteToggle(item)} />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.imageContainer}>
            <Image source={require('../../assets/elements/bg.png')} style={styles.bg} resizeMode="contain" />
            <Image
              source={item.image}
              style={styles.aircraftImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.descriptionContainer}>
            <Text style={[styles.name, { fontFamily: fonts.bold }]}>
              {item.name}
            </Text>
            <Text style={[styles.subtitle, { fontFamily: fonts.regular }]}>
              {item.subtitle}
            </Text>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
                Overview
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Type: {item.overview.type}
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Manufacturer: {item.overview.manufacturer}
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                First Flight: {item.overview.firstFlight}
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Role: {item.overview.role}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
                Specifications
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Top Speed: {item.Specifications.TopSpeed} km/h
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Range: {item.Specifications.Range} km
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Engines: {item.Specifications.Engines}
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Service Ceiling: {item.Specifications['Service Ceiling']} m
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                Crew: {item.Specifications.Crew}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { fontFamily: fonts.regular }]}>
                Tags
              </Text>
              <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
                {item.tags.join(', ')}
              </Text>
            </View>
          </View>
        </ScrollView>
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
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  aircraftImage: {
    width: width * 0.9,
    height: 200,
  },
    bg: {
    position: 'absolute',
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
  },
  favoriteIcon: {
    width: 24,
    height: 24,
  },
  descriptionContainer: {
    borderRadius: 10,
    padding: 15,
  },
  name: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    color: '#D50000',
    textAlign: 'center',
    marginBottom: 15,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#D50000',
    marginBottom: 10,
  },
  detail: {
    fontSize: 16,
    color: '#bbb',
    marginBottom: 5,
  },
});

export default DetailisScreen;