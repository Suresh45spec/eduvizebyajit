import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MarketplaceScreen from '../screens/MarketplaceScreen';
import MaterialDetailScreen from '../screens/MaterialDetailScreen';

const Stack = createStackNavigator();

export default function MarketplaceStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#fff',
        },
        headerTintColor: '#333',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="MarketplaceList" 
        component={MarketplaceScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen 
        name="MaterialDetail" 
        component={MaterialDetailScreen}
        options={{
          title: 'Material Details',
        }}
      />
    </Stack.Navigator>
  );
}

