import { View, Text,TextInput ,Pressable} from 'react-native';
import { useState } from 'react';
import { useItems } from '../context/ItemsContext';
import type { FoundItem } from '../context/ItemsContext';



export default function PostScreen() {
  const [itemName, setItemName] = useState('');
  const[description,setDescription]=useState('');
  const[location,setLocation]=useState('');
  const [error, setError] = useState('');
  const [success,setSuccess]=useState('');
 
  const { items, addItem } = useItems();

    const handleSubmit = () => {
      if (itemName.trim() === '' || description.trim() === '' || location.trim() === '') {
        setError("Please fill in all fields before submitting.")
        setSuccess('');
      }
      else{
        setError('');
        setSuccess('Form submitted successfully!');

        const foundItem ={
          id:Date.now().toString(),
          name : itemName,
          description : description ,
          location : location
        }
        
        addItem(foundItem);
        
        console.log(foundItem);


        setItemName('');
        setDescription('');
        setLocation('');
       

      }
      
    
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Post a Found Item</Text>
      <TextInput  style={{ borderWidth:1,borderColor:'gray',borderRadius:8,padding:12,width:"80%",marginTop:20}} 
      placeholder="Enter Item Name" 
      value={itemName}
      onChangeText={setItemName}/>
      <TextInput  style={{ borderWidth:1,borderColor:'gray',borderRadius:8,padding:12,width:"80%",marginTop:20,height:100, textAlignVertical:'top'}} 
      placeholder="Enter Item Description" 
      value={description}
      onChangeText={setDescription}
      multiline={true}/>
      <TextInput style={{ borderWidth:1,borderColor:'gray',borderRadius:8,padding:12,width:"80%",marginTop:20}} 
      placeholder="Enter location Found"
     
      value={location}
      onChangeText={setLocation}/>

      {error !== '' && (
      <Text style={{ color: 'red', fontSize: 14, marginTop: 10 }}>
      {error}
      </Text>
      )}

      {success !== '' && (
        <Text style={{ color: 'green', fontSize: 14, marginTop: 10 }}>
          {success}
        </Text>
      )}
    
     <Text>
     Total items submitted: {items.length}
     </Text>

      <Pressable style={{backgroundColor:'blue',padding:15,marginTop:20,borderRadius:10}}
       onPress={handleSubmit}
      >
        <Text style={{color:'white',fontWeight:'bold'}}>
          Submit </Text>

      </Pressable>
    </View>
  );
}

