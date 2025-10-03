import {View,  Text, StyleSheet, Image, TouchableOpacity} from   'react-native';
import { useLocalSearchParams } from 'expo-router';
import { router } from 'expo-router';
import { Alert } from 'react-native';

export default function Product () {
    function back(){
            if(!router.canGoBack()){
                Alert.alert('Atenção', 'Não é possível voltar mais')
                return
            }
            router.back()
        }
    const { id } = useLocalSearchParams();
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Estou na foto com: {id}</Text>
            <Image style={styles.foto} source={require('@/assets/euemanu.jpeg')} />
            <TouchableOpacity onPress={back}>
                           
            
                            <Text style={styles.button}>Voltar</Text>
            
                        </TouchableOpacity>
        </View>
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
    },
    subtitle: {
        fontSize: 17,
        textAlign: 'center',
        marginHorizontal: 30,
        color: 'white',
        marginTop: 20,
        paddingBottom: 40,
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
        width: 300,
        height: 300,
        borderRadius: 200,
        borderWidth: 2,
        borderColor: '#DB7093',
            },
})
