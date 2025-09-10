import { Text, View, Image, TextInput, Pressable, TouchableOpacity, ScrollView, Alert, Platform, StyleSheet, Dimensions} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import Button from '../../component/button';
import Input from "../../component/input";
import Feather from '@expo/vector-icons/Feather';
import { router } from "expo-router";

const SignUp = ()=> {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword ] = useState("")
  const [hidePassword, setHidePassword] = useState(false);
  const [hideConfirmPassword, setHideConfirmPassword] = useState(false);
  const [checked, setChecked] = useState(false)
  const {height, width} = Dimensions.get("window")

  return(

    
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>

          <View style={styles.view}>

            <Image style={styles.image} source={require('../../assets/images/logo1.png')}/>


            <Text style={styles.text}>Create new account</Text>

          </View>
          
          
          <Input 
          text="Email address"
          placeholder="Enter your email address"
          keyboardType="email-address" 
          value={email}
          onChangeText={(text)=>{
          setEmail(text)
          }} />

          <Input 
          text="Password"
          placeholder="Enter your password"
          secureTextEntry={!hidePassword} 
          value={password}
          onChangeText={(text)=>{
          setPassword(text)
          }}
          toogleSecureEntry={ ()=> setHidePassword(!hidePassword)}
          renderIcon icon ={<Feather 
            name={hidePassword? "eye": "eye-off"} 
            size={24} 
            color="grey" 
            />}
          />

          <Input 
          text="Confirm Password"
          placeholder="Enter your confirm password"
          secureTextEntry={!hideConfirmPassword} 
          value={confirmPassword}
          onChangeText={(text)=>{
          setConfirmPassword(text)
          }}
          toogleSecureEntry={ ()=> setHideConfirmPassword(!hideConfirmPassword)}
          renderIcon icon ={<Feather 
            name={hideConfirmPassword? "eye": "eye-off"} 
            size={24} 
            color="grey" 
            />}
          />

          

          {/* <TouchableOpacity onPress = {() => {
            setHidePassword(!hidePassword)
          }} style={{position:'absolute', right: width * 0.03, top: height * 0.36}}>
            <Feather 
            name={hidePassword? "eye": "eye-off"} 
            size={24} 
            color="black"
             /> */}
          {/* </TouchableOpacity> */}

          

          <Text style={{alignSelf:'flex-end', marginBottom:30, marginTop:10, color:'grey', fontFamily:'semibold', fontWeight:600}}>Forgot password?</Text>

          <View style={{flexDirection:'row', alignItems:'center'}}>

            <TouchableOpacity onPress={()=>{setChecked(!checked)}} style={styles.circle}>
              {checked && <View style={styles.checked}/>}
            </TouchableOpacity>

            <Text style={{marginHorizontal:10, color:'grey', fontFamily:'medium', fontWeight:500}}>I've read and agreed to 
            <Text style={{color:'#004643'}}> User Agreement </Text> 
            <Text>and</Text> 
            <Text style={{color:'#004643'}} > Privacy Policy </Text>
            </Text>

            
          </View>
          

          <Button text='Sign Up'/>

          <View style={{alignItems:'center'}}> 
            <Text style={{marginTop:20, color:'grey', fontFamily:'regular', fontweight: 400}}>other way to sign in</Text>
            <View style={{flexDirection:'row', marginBottom:40 }}>
              <Image style={styles.image2} source={require('../../assets/images/google.png')}/>
              <Image style={styles.image2} source={require('../../assets/images/facebook.png')}/>
            </View>

            <Text style={{color:'grey', fontFamily:'regular', fontweight: 400}}>Already have an account? <Text style={{color:'#004643'}} onPress={()=> router.push('./sign-in')}>Back to Sign in</Text> </Text>
            
          </View>
          

            
        </ScrollView>
      </SafeAreaView>
  );
};

export default SignUp;

    const styles = StyleSheet.create({
    container:{
      flex: 1,
      margin: 20,
    }, 

    image:{
      width: 100,
      height: 80,
      // marginVertical: 20,
    },

    view:{
      alignItems:'center',
    },

    text:{
      margin:15,
      fontFamily:'semibold',
      color: '#004643',
      fontSize: 20
    }, 

    image2:{
      width: 60,
      height: 60,
      marginTop: 20,
      marginHorizontal:5
    },

    circle:{
      width:20,
      height:20,
      borderWidth:1,
      borderRadius:12,
      borderColor:'grey',
      backgroundColor:'#F4F4F4',
      borderWidth:2,
      alignItems:'center',
      justifyContent:'center'
    },

    checked:{
      backgroundColor:'#004643',
      width:20,
      height:20,
      borderRadius:12

    }

    
    
    })
