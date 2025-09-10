import { useEffect } from "react";
import { View, Image, StyleSheet, TouchableOpacity, Text, Pressable } from "react-native";
import { router } from "expo-router";

export default function IndexScreen() {

  const goToSignIn = ()=> {
    router.push('./sign-in')
  };

  useEffect(()=>{
    const timer = setTimeout(goToSignIn, 3000);

    return () => clearTimeout(timer)
  },[])
  
  

  return (
    <Pressable onPress = {goToSignIn} style={{flex:1}}>

      <Image resizeMode="cover" source={require('../assets/images/splash.png')} style={styles.background}/>
      
        <View style={styles.view}>
        <Image resizeMode="contain" source={require('../assets/images/plantshop.png')} style={styles.logo}/>
      </View>
      

    </Pressable>
  );
}

const styles = StyleSheet.create({

  background: {
    width: "100%",
    height: "100%",
    position:'absolute'
 },
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  logo: {
   width:"60%", 
   height:"40%",
  },

});
