import { View, Text, FlatList } from 'react-native';
import { useItems } from '../context/ItemsContext';

export default function BrowseScreen() {
    const { items } = useItems();

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
                Browse Found Items
            </Text>

            <Text>Total found items: {items.length}</Text>

            <FlatList
                data={items}
                renderItem={({ item }) => (
                    <View>
                        <Text>{item.name}</Text>
                        <Text>{item.description}</Text>
                        <Text>{item.location}</Text>
                    </View>
                )}
            />
        </View>
    );
}