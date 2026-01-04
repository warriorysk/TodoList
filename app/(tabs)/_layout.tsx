import useTheme from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
const TabsLayout = () => {
    const {colors} = useTheme();
  return (
   <Tabs screenOptions={{headerShown:false, tabBarActiveTintColor:colors.primary , tabBarInactiveTintColor: colors.textMuted,
    tabBarStyle:{
        backgroundColor:colors.surface,
        borderTopColor:colors.border,
        borderTopWidth:2,
        height:90,
        paddingBottom:20,
        paddingTop:10

    },
    tabBarLabelStyle:{
        fontSize: 16,
        fontWeight:"600"
    }
   }}>
    <Tabs.Screen name='index' options={{
        title:"Todos",
        tabBarIcon: ({color,size}) => (
            <Ionicons name='flash' size={size} color={color}/>
        )
    }}/>
     <Tabs.Screen name='settings' options={{
        title:"Settings",
        tabBarIcon: ({color,size}) => (
            <Ionicons name='settings' size={size} color={color}/>
        )
    }}/>
   </Tabs>
  )
}

export default TabsLayout