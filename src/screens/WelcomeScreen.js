import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: 'Welcome',
      image: require('../../assets/welcome/image1.png'),
      text: 'Explore the skies. Discover every aircraft ever built.',
      button: require('../../assets/welcome/start.png'),
    },
    {
      title: 'Discover by Type',
      image: require('../../assets/welcome/image2.png'),
      text: 'Fighters, Bombers, Transport, Commercial, and more.',
      button: require('../../assets/welcome/next.png'),
    },
    {
      title: 'Master The Details',
      image: require('../../assets/welcome/image3.png'),
      text: 'Top speed, range, Mach, payload — all in one place.',
      button: require('../../assets/welcome/lets.png'),
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
      <SafeAreaView style={styles.container}>
          <Text style={[styles.stepTitle, { fontFamily: fonts.regular }]}>{stepsData[step].title}</Text>
          <Image source={stepsData[step].image} style={styles.stepImage} />
          <Text style={[styles.stepText, { fontFamily: fonts.regular }]}>{stepsData[step].text}</Text>

          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Image source={stepsData[step].button} />
          </TouchableOpacity>
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
    // justifyContent: 'center', 
    alignItems: 'center',
    padding: 10,
  },
  stepTitle: {
    fontSize: 50,
    color: '#fff',
    marginTop: 40,
    fontWeight: 900,
    textAlign: 'center',
  },
  stepText: {
    fontSize: 25,
    color: '#fff',
    fontWeight: 500,
    textAlign: 'center',
    marginTop: -20,
    marginBottom: 20,
  },
  stepImage: {
    marginVertical: 30,
    resizeMode: 'contain',
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 40,
  },
});

export default WelcomeScreen;