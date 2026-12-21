import { View, Text ,Pressable} from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
return (
  <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
    <Text style ={{fontSize:30, fontWeight:'bold',color:'blue'}}>
     Welcome to LostYetFound

     </Text>

     <Text>
     Find your belongings on campus


</Text>
<Pressable style={{backgroundColor:'blue',padding:15,marginTop:20,borderRadius:10}}
onPress={() =>router.push('/post')}>

   <Text style ={{color:'white',fontSize:18,fontWeight:'bold'}}>
    Post a Found Item
   </Text>
</Pressable>

<Pressable style={{backgroundColor:'blue',padding:15,marginTop:20,borderRadius:10}}
onPress={() => router.push('/browse')}>
  <Text style ={{color:'white',fontSize:18,fontWeight:'bold'}}>
    Browse Found Items
  </Text>
</Pressable>



  </View>
  

);

}