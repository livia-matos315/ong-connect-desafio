import React from "react";
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import { RootStackParamList } from "./types/navigation";
import LoginScreen from "./screens/LoginScreen";
import DashboardScreen from "./screens/DashboardScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {

    return(

        <Stack.Navigator initialRouteName = "Login"
        screenOptions = {{headerShown: false}}
        >
        <Stack.Screen
          name = "Login"
          component = {LoginScreen}
          options = {{title: 'Acesso', headerShown: false}}
          />

        <Stack.Screen
          name = "Dashboard"
          component = {DashboardScreen}
          options = {{title: 'Dashboard Principal'}}
          />
          </Stack.Navigator>
    );
};