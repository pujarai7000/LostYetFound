import { View, Text,Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useItems } from '../../context/ItemsContext';

export default function ItemDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { items } = useItems();

    const selectedItem = items.find(item => item.id === id);
    


   

    if (!selectedItem) {
        return (
            <View>
                <Text>Item not found.</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, padding: 20 }}>
            {selectedItem.imageUri && (
        <Image
        source={{ uri: selectedItem.imageUri }}
        style={{
            width: '100%',
            height: 280,
            borderRadius: 12,
            marginBottom: 20
        }}
        resizeMode="contain"
    />
)}
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
                {selectedItem.name}
            </Text>

            <Text style={{ fontSize: 16, marginTop: 20 }}>
                Description: {selectedItem.description}
            </Text>

            <Text style={{ fontSize: 16, marginTop: 10 }}>
                Location: {selectedItem.location}
            </Text>
        </View>
    );
}