import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, RobotoMono_400Regular, RobotoMono_700Bold, RobotoMono_900Bold } from '@expo-google-fonts/roboto-mono'; 

const FontContext = createContext();

export const FontProvider = ({ children }) => { 
  const [fontsLoaded] = useFonts({
    RobotoMono_400Regular,
    // RobotoMono_700Bold,
    // RobotoMono_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'RobotoMono_400Regular', 
        medium: 'RobotoMono_700Bold', 
        bold: 'RobotoMono_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
