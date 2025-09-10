
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";


const Button = ({text})=>{
    return(
        <View>
            <TouchableOpacity style={styles.button}>
                <Text style={{alignSelf:'center', color:'white'}}>{text}</Text>
            </TouchableOpacity>
        </View>
    )
};

const styles = StyleSheet.create({
    button:{
      height:50,
      width:'100%',
      borderWidth:1,
      borderRadius:30,
      padding:10,
      justifyContent:'center',
      marginTop:30,
      backgroundColor:'#004643'
    }
});

export default Button;