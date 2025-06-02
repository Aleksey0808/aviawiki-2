import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Entypo from '@expo/vector-icons/Entypo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary } from 'react-native-image-picker';
import Header from '../components/Header';

const ProfileScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem('userProfile');
        if (storedProfile) {
          const parsedProfile = JSON.parse(storedProfile);
          setName(parsedProfile.name || '');
          setUsername(parsedProfile.username || '');
          setBirthDate(parsedProfile.birthDate || '');
          setAvatar(parsedProfile.avatar || null);
        }
      } catch (error) {
        console.log('Error loading profile:', error);
      }
    };
    loadProfile();
  }, []);

  const pickAvatar = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 300,
      maxHeight: 300,
      quality: 1,
    };
    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        const uri = response.assets[0].uri;
        setAvatar({ uri });
      }
    });
  };

  const handleSaveProfile = async () => {
    const updatedProfile = {
      name,
      username,
      birthDate,
      avatar,
    };
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(updatedProfile));
      console.log('Profile saved to AsyncStorage');
    } catch (error) {
      console.log('Error saving profile:', error);
    }
  };

  return (
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Header title={'PROFILE'} />
          <View style={styles.profileCard}>
            <TouchableOpacity onPress={pickAvatar} style={styles.avatarContainer}>
              <Image
                source={avatar || require('../../assets/default-avatar.png')}
                style={styles.avatar}
              />
              <View style={styles.changeAvatarOverlay}>
                <Entypo name="edit" size={24} color="#fff" />
              </View>
            </TouchableOpacity>
              <Text style={styles.name}>{name || 'Your Name'}</Text>
              <Text style={styles.userName}>@{username || 'Your Name'}</Text>
            <Text style={styles.titleInput}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="#fff"
            />
             <Text style={styles.titleInput}>Username</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder="Username"
              placeholderTextColor="#fff"
            />
             <Text style={styles.titleInput}>Date of Birth</Text>
            <TextInput
              style={styles.input}
              value={birthDate}
              onChangeText={setBirthDate}
              placeholder="Birth date (DD/MM/YYYY)"
              placeholderTextColor="#fff"
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#101010',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  profileCard: {
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#4AB8A0',
  },
  changeAvatarOverlay: {
    position: 'absolute',
    bottom: -10,
    right: -20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  userName: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 10,
  },
  titleInput: {
    width: '100%',
    textAlign: 'left',
    color: '#D50000',
    fontSize: 14,
    marginBottom: 10,
  },
  input: {
    // padding: 10,
    width: '100%',
    marginBottom: 40,
    color: '#fff',
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#AAAAAA',
  },
  saveButton: {
    backgroundColor: '#D50000',
    borderRadius: 8,
    padding: 10,
    width: '100%',
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;