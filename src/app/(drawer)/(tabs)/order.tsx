import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import { router } from 'expo-router';

export default function Order(){
    
    return(
         <TouchableOpacity style={styles.container}onPress={() => router.navigate({ pathname: '/product/[id]', params: { id: 'Manuela Boneti' } })}>
                <Text style={styles.button}>Abrir foto</Text>
            </TouchableOpacity>

       
    )

}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFC0CB',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#DB7093',
        textDecorationColor: '#DB7093',
        textDecorationStyle: 'solid',
        marginBottom: 50,
    },
    subtitle: {
        fontSize: 17,
        textAlign: 'center',
        marginHorizontal: 30,
        color: 'white',
       
       
    },
    button: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#DB7093',
        backgroundColor: '#FFE4E1',
        borderRadius: 3,
        padding: 8,
        marginTop: 20,

    },
    foto: {
        width: 270,
        height: 100,
     
        borderWidth: 2,
        borderColor: '#DB7093',
            },

})