import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import { router } from 'expo-router';
export default function Produtos(){
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Sobre mim
            </Text>

<Text style={styles.subtitle}>
    Sou uma pessoa em constante evolução, sempre buscando aprender, crescer e enfrentar novos desafios. Valorizo a dedicação, a empatia e o respeito, tanto na vida pessoal quanto profissional. Acredito que o equilíbrio entre razão e sensibilidade é essencial para construir boas relações e alcançar objetivos com propósito.
    
    Tenho facilidade em me adaptar a diferentes contextos e gosto de colaborar em ambientes onde a troca de ideias é valorizada. Curioso(a) por natureza, estou sempre em busca de novos conhecimentos que possam ampliar minha visão de mundo e contribuir para minha trajetória.
    
    Seja em projetos pessoais ou profissionais, procuro atuar com responsabilidade, comprometimento e autenticidade.
</Text>
              
           
            <TouchableOpacity onPress={() => router.back() } 
            >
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
        textDecorationLine: 'underline',
        textDecorationStyle: 'solid',
    },
    button: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#DB7093',
        backgroundColor: '#FFE4E1',
        borderRadius: 3,
        padding: 8,

    },
    subtitle: {
        fontSize: 15,
        textAlign: 'center',
        marginHorizontal: 30,
        color: 'gray',
        marginTop: 20,
    }
})