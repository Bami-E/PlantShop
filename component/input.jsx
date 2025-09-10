import { Text, TextInput, StyleSheet, View, TouchableOpacity } from "react-native"


const Input = ({placeholder, keyboardType, secureTextEntry, text, onChangeText, value, icon, renderIcon, toogleSecureEntry})=>{
    return(
        <View>
            <Text style={styles.text}>{text}</Text>
            <View style={styles.inputContainer}>
                <TextInput placeholder={placeholder} keyboardType={keyboardType} secureTextEntry={secureTextEntry} onChangeText={onChangeText} value={value}  />
                
                <TouchableOpacity onPress={toogleSecureEntry}>
                    {renderIcon && icon}
                    {/* this means if the is a render icon prop in my main code i should render the icon */}
             
                </TouchableOpacity>
                 
                
            </View>
            
        </View>
        
    )
};

const styles = StyleSheet.create({
    inputContainer:{
    flexDirection:'row',
    borderWidth: 1,
    height:50,
    borderRadius:8,
    width: '100%',
    padding: 5,
    paddingRight: 15,
    marginVertical:5,
    justifyContent:'space-between',
    alignItems:'center'
    },

    text:{
        marginVertical:5,
        fontWeight:'600',
        fontFamily:'semibold'
    }, 

    
});

export default Input;