import { View, Text ,Pressable} from 'react-native';

export default function HomeScreen() {
return (
  <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
    <Text style ={{fontSize:30, fontWeight:'bold',color:'blue'}}>
     Welcome to LostYetFound

     </Text>

     <Text>
     Find your belongings on campus


</Text>
<Pressable>

   <Text>
    Post a Found Item
   </Text>
</Pressable>
  </View>
  

);

}