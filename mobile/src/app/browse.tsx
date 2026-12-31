import { View, Text, FlatList, TextInput, Pressable, Image } from 'react-native';
import { useItems } from '../context/ItemsContext';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function BrowseScreen() {
    const { items } = useItems();
    const [searchQuery, setSearchQuery] = useState('');
    const router = useRouter();

    // Filter items based on search input
    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );

    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
                Browse Found Items
            </Text>

            <Text>Total found items: {items.length}</Text>

            <TextInput
                placeholder="Search found items..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={{
                    borderWidth: 1,
                    borderColor: 'gray',
                    borderRadius: 8,
                    padding: 12,
                    width: '80%',
                    marginVertical: 15
                }}
            />

            <FlatList
                data={filteredItems}
                keyExtractor={(item) => item.id}

                ListEmptyComponent={
                    <Text style={{ color: 'gray', marginTop: 20 }}>
                        No matching items found.
                    </Text>
                }

                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => {
                            router.push({
                                pathname: '/item/[id]',
                                params: { id: item.id }
                            });
                        }}
                        style={{
                            backgroundColor: 'white',
                            padding: 16,
                            marginVertical: 8,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor: '#ddd'
                        }}
                    >

                        {/* NEW: Display the submitted image */}
                        {item.imageUri !== null && (
                            <Image
                                source={{ uri: item.imageUri }}
                                style={{
                                    width: 220,
                                    height: 160,
                                    borderRadius: 10,
                                    marginBottom: 12
                                }}
                                resizeMode="cover"
                            />
                        )}

                        <Text style={{
                            fontSize: 20,
                            fontWeight: 'bold',
                            color: 'blue',
                            marginBottom: 5
                        }}>
                            {item.name}
                        </Text>

                        <Text style={{
                            fontSize: 16,
                            color: 'black',
                            marginBottom: 8
                        }}>
                            Description: {item.description}
                        </Text>

                        <Text style={{
                            fontSize: 14,
                            color: 'gray',
                            marginBottom: 10
                        }}>
                            Location: {item.location}
                        </Text>
                    </Pressable>
                )}
            />
        </View>
    );
}