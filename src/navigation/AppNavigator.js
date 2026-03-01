import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';

const Stack = createStackNavigator();

export default function AppNavigator() {
  // For now, we'll show auth by default
  // In a real app, you'd check authentication state here
  // const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Auth"
      >
        <Stack.Screen 
          name="Auth" 
          component={AuthNavigator}
        />
        <Stack.Screen 
          name="Main" 
          component={TabNavigator}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

