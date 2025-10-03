import {View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { router } from 'expo-router';



export default  function SignUp() {
   
    function back(){
        if(!router.canGoBack()){
            Alert.alert('Atenção', 'Não é possível voltar mais')
            return
        }
        router.back()
    }
    return (
        <View style={styles.container}>
           
            <Text style={styles.title}>Meu Perfil</Text>
            <Image  style={styles.foto} source={require('@/assets/minha_foto.jpg')} />
            <Text style={styles.subtitle}>
                O desenvolvimento de sistemas é uma área essencial dentro da tecnologia da informação, responsável por criar soluções digitais que atendem às mais diversas necessidades de empresas, instituições e usuários finais. Envolve o planejamento, a criação, a implementação e a manutenção de softwares e aplicativos que automatizam processos, otimizam operações e promovem a inovação.
Esse processo é realizado por profissionais especializados, como analistas, desenvolvedores e engenheiros de software, que trabalham com diferentes linguagens de programação, frameworks e metodologias de desenvolvimento — como Agile, Scrum e DevOps — para garantir a entrega de sistemas eficientes, seguros e escaláveis.           
                </Text>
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
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: '#DB7093',
            },
})
    