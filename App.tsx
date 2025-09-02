import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';

export default function App() {
  return (
    
    <ImageBackground
    source = {{uri:'https://i.pinimg.com/736x/fc/ee/22/fcee22d173396b71f83f60fab1615444.jpg'}}
    style = {styles.background}
    >
    <View style={styles.topContainer}/>
      <Text style = {styles.text}>Welcome to the ID app.</Text>
      <Image
      source={{uri: 'https://ci3.googleusercontent.com/mail-img-att/AGAZnRrB15K4WRYJik3x2tAWxA5A0EXaEJAFO5608Hn3-XX6cPyKZyrf_XodfqXK3csY8SSfuVBOcvEjPeBLPPYdQpVVSOGpelqetzSeLZN_eZMNkv0j5Q4VAJdzvHRXzh31qHjPnloprlh0ZG65vbonYTUlTQpd6w0pItpw3rNFSiisTCdfrXrkMvhDrsMJMtf_khjBAiM7e3x6NU8iPo94GId1JtYogmpqUIcn7Z1J2i2JcvbaBRjaC6Wj5qca7TIJBHxqrGYtcH9Zo-47SvSUXEoj2Pt2fD7RrtmmzWMLDiDal91FcXP5ZtSJprc_m6C3ZW7xp5OmDKyV9oCbbeIi7JcUyKW40JSR03k0GaB4VTp8uis7ZfaLDDEnBooGCWXXCpXglzBnNWzX4T-um0Y_V4PV44fh5_FTeZC6OgexC_vmverJCtcuQznotQR_5V0HHLMNZzY8cYoJKcnmmuYzrsNJZ9OHM9YhFdBMWjfMnmqfjCGObZgwtLANEygZ39e3Tj-XkHgo6Wn7VLH3I7Ch_GLxWVSfjf0Mip2n1N7UQosJSiDGyFALdW62pXD8FjmhapEvGHaXx55wJGGlk93_xNSUUzMf3o7aFJTeXOGAhUGq6zf7S_KAcIKA36XkacNUP4oRD-w3_epVC2HJU7VFYNXcyFjBjg9BEA9qJyGgsEBkreG7qZehA_wc6az18FLb_DVm6KWk4XtmwENZC-XKHMAy_llps5e1jqtyIwzyT-xMI_KfFByz-gxiuB_TOi_4iZikMVXiWnnoORFETfG4MoevrUuOpWg8MjctiuAT_ZzkjBzipq8yagfou34irJChjzzbFk5O7MZBOFFCry_iL4ZKSRAp3tNAhFUGQ44BXKnT1oiruOOP92eEJIKtH3DUhKad5EdxxqL-HfkfeqmMbUv6KG916iyAH_721FCNwuIJI3KXkjuWAwgoApCTnjGsXF3iTCmwO39nDNfKp_xsVoori7o8-6FmZTdCX8o8dsGrur9MohmRnbNIk6LRmAj4ppHV5hoJDBwP_vNR1uZOh2Y4-Rirgux3NJIh9aYF3qQmtjB0982ZZMI6UjYsq8yTQLg=s0-l75-ft'}}
      style={styles.smallImage} />

    <View style={styles.container}>
      <Text>Olivia May Guichard</Text>
      <Text>ST10486576</Text>
      <Text>Higher Certificate in Mobile Application and Web Development</Text>
      <Text>19 y/o</Text>
      
      <Text>Likes strawberry matcha lattes.</Text>
      <Text>Is a cat person.</Text>


      <StatusBar style="auto" />
    </View>
    </ImageBackground>
  );
}
  

const styles = StyleSheet.create({
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,

  },

  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }, 
  background:{
    flex:1,
    resizeMode: 'cover',
  },
  text:{
    fontSize: 22, 
    fontWeight: 'bold',
    color: '#193934ff',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  smallImage:{
    width: 120,
    height: 120,
    borderRadius: 10,
  },

});