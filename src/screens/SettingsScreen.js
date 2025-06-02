import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const SettingsScreen = ({ navigation }) => {

const handlePolicy = () => {
  Linking.openURL('https://mediagroup.click/aviabase-policy');
};

const handleTerms = () => {
  Linking.openURL('https://mediagroup.click/aviabase-terms');
};

  return (
      <SafeAreaView style={styles.container}>
        <Header title={'SETTINGS'} />
         <View style={styles.wrapperPolicy}>
          <TouchableOpacity style={styles.link} onPress={handlePolicy}>
             <Image source={require('../../assets/policy.png')} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.link} onPress={handleTerms}>
             <Image source={require('../../assets/terms.png')} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#101010',
  },
   wrapperPolicy: {
    marginTop: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    gap: 40,
  },
  link: {
  },
});

export default SettingsScreen;