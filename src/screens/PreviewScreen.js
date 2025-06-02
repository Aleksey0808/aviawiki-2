
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from 'react-native';
import * as Updates from "expo-updates";
import { useFont } from '../context/FontContext';
import * as Progress from 'react-native-progress';
import { SafeAreaView } from 'react-native-safe-area-context';

const PreviewScreen = ({ navigation }) => {
  const fonts = useFont();
  const [progress, setProgress] = useState(0);
  
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 1) {
            clearInterval(interval); 
            return 1;
          }
          return prev + 0.1; 
        });
      }, 550);
  
      return () => clearInterval(interval); 
    }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
      <SafeAreaView style={styles.container}>
      <Image style={styles.cloudTop} source={require('../../assets/loading/cloudTop.png')} />
      <Image style={styles.cloud} source={require('../../assets/loading/cloud.png')} />
      <Image style={styles.cloudBottom} source={require('../../assets/loading/cloudBottom.png')} />
      <Image style={styles.aviaTop} source={require('../../assets/loading/aviaTop.png')} />
      <Image style={styles.aviaBottom} source={require('../../assets/loading/aviaBottom.png')} />
      <View style={styles.progressContainer}>
        <Progress.Bar
          progress={progress} 
          width={150} 
          height={10}
          color="#ee0606" 
          unfilledColor="#101010" 
          borderWidth={1} 
          borderColor='#fff'
          borderRadius={30} 
          animated={true} 
        />
      </View>
        <Text style={[styles.text, { fontFamily: fonts.regular }]}>Loading...</Text>
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
    justifyContent: 'flex-end', 
    alignItems: 'center',
    padding: 10,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 40, 
  },
  cloudTop: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  cloud: {
    position: 'absolute',
  },
  cloudBottom: {
    position: 'absolute',
    top: 0,
  },
  aviaTop: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  aviaBottom: {
    position: 'absolute',
    bottom: 100,
    left: 0,
  },
  text: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 20,
    fontWeight: 900,
  },
});

export default PreviewScreen;
