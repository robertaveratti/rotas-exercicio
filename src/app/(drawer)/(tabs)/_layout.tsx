
import { Tabs } from "expo-router";
import { MaterialIcons } from '@expo/vector-icons';

export default function TabsLayout(){
     return (
      <Tabs screenOptions={{
         headerShown: false,
         tabBarLabelPosition: 'beside-icon',
         tabBarStyle:{
            flexDirection: 'row'
         }
      }}>
         <Tabs.Screen name="index"
          options={{
            tabBarActiveTintColor: '#DB7093',
            tabBarLabel: 'Sobre Mim',
            tabBarIcon: ({  size }) => (
               <MaterialIcons name="face-3" color={'#DB7093'} size={size} />
               ),
            tabBarItemStyle: {flex: 1}
            }} />
         <Tabs.Screen name="order"
          options={{
            tabBarActiveTintColor: '#DB7093',
             tabBarLabel: 'Foto',
               tabBarIcon: ({ size }) => (
                   <MaterialIcons name="image" color={'#DB7093'} size={size} />
               ),
               tabBarItemStyle: {flex: 1}
            }} />
         <Tabs.Screen name="product"
            options={{
               tabBarButton: () => null,
               tabBarItemStyle: {flex: 0}
            }} />

        </Tabs>
     )
}
