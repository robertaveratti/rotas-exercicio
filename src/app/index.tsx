import {View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';

export default  function Index() {
    function SignUp(){
      router.navigate('/sign-up')
  
    }
    function signin(){
        router.navigate('/(drawer)/(tabs)');
        }

    return (
        <View style={styles.container}>
                        <Image  style={styles.foto} source={require('@/assets/welcomerotass.jpg')} />
            <TouchableOpacity
            activeOpacity={0.6}
            style={styles.button}
            onPress={signin}
          >
                <Text style={styles.title}>Entrar</Text>
                
            </TouchableOpacity>
           
        
            <TouchableOpacity 
            activeOpacity={0.6}
            style={styles.button}
            onPress={SignUp}>

                <Text style={styles.title}>Perfil</Text>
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
        fontSize: 15,
        fontWeight: 'bold',
        color: '#fff',
        
    },
    button:{
        backgroundColor: '#DB7093',
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 5,
        marginTop: 20,
       
    },
    foto: {
        width: 300,
        height: 300,
       borderRadius: 100,
        borderWidth: 2,
        borderColor: '#DB7093',
            }

})
    