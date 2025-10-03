import {Drawer} from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MaterialIcons } from "@expo/vector-icons";

export default function DrawerLayout(){
  
    return (
       
        <GestureHandlerRootView>
             
            <Drawer screenOptions={{title: 'Contato',
               drawerActiveTintColor: '#DB7093',
               drawerIcon: ({  size }) => (
                  <MaterialIcons name="image" color={'#DB7093'} size={size} />
                  ),
               drawerItemStyle: {flex: 1}
            }}>
                <Drawer.Screen name="(tabs)" options={{title: 'Sobre Mim'}} />
                <Drawer.Screen name="contato" options={{title: 'Contato'}} />
                
                   
            </Drawer>
        </GestureHandlerRootView>
    )
}
    


