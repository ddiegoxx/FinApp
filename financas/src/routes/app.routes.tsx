import React, {JSX} from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from '../pages/Home';
import New from '../pages/New';
import Profile from '../pages/Profile';
import CustomDrawer from '../components/CustomDrawer';
import { Movement } from '../@types';

export type AppDrawerParamList = {
  Home: undefined;
  Registrar: { receive?: Movement };
  Perfil: undefined;
};

const AppDrawer = createDrawerNavigator<AppDrawerParamList>();

export default function AppRoutes(): JSX.Element {
  return (
    <AppDrawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#FFF',
          paddingTop: 20,
        },
        drawerActiveBackgroundColor: '#3b3dbf',
        drawerActiveTintColor: '#FFF',
        drawerInactiveBackgroundColor: '#F0F2FF',
        drawerInactiveTintColor: '#121212',
        unmountInactiveScreens: true,
        lazy: true,
      }}
      sceneContainerStyle={{ 
        backgroundColor: 'transparent',
        opacity: 1,
      }}
    >
      <AppDrawer.Screen 
        name="Home" 
        component={Home}
        options={{
          accessibilityRole: 'main',
        }}
      />
      <AppDrawer.Screen 
        name="Registrar" 
        component={New}
        options={{
          accessibilityRole: 'form',
        }}
      />
      <AppDrawer.Screen 
        name="Perfil" 
        component={Profile}
        options={{
          accessibilityRole: 'region',
        }}
      />
    </AppDrawer.Navigator>
  );
}