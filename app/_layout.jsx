import { Stack } from "expo-router";
import { useFonts } from "expo-font";


export default function RootLayout() {

  const [loaded, error] = useFonts({
    'medium': require('../assets/fonts/static/Manrope-Medium.ttf'),

    'semibold': require('../assets/fonts/static/Manrope-SemiBold.ttf'),

    'regular': require('../assets/fonts/static/Manrope-Regular.ttf'),
  })

  console.log(`loaded: ${loaded} error: ${error}`)
  return( 
  <Stack screenOptions={{headerShown:false}}>
    <Stack.Screen name="index"/>
    <Stack.Screen name="(auth)"/>
  </Stack>
)}
