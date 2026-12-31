import { View, Text, TextInput, Pressable, Image,Platform } from 'react-native';
import { useState } from 'react';
import { useItems } from '../context/ItemsContext';
import type { FoundItem } from '../context/ItemsContext';
import * as ImagePicker from 'expo-image-picker';

export default function PostScreen() {
    const [itemName, setItemName] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);

    const { items, addItem } = useItems();

    const takePhoto = async () => {
    if (Platform.OS !== 'web') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            setError('Camera permission is required.');
            setSuccess('');
            return;
        }
    }

    const result = await ImagePicker.launchCameraAsync({
        quality: 1
    });

    if (!result.canceled) {
        setImageUri(result.assets[0].uri);
    }
};

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            quality: 1
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    const handleSubmit = () => {
        if (
            itemName.trim() === '' ||
            description.trim() === '' ||
            location.trim() === ''
        ) {
            setError("Please fill in all fields before submitting.");
            setSuccess('');
        } else {
            setError('');
            setSuccess('Form submitted successfully!');

            const foundItem: FoundItem = {
                id: Date.now().toString(),
                name: itemName,
                description: description,
                location: location,
                imageUri: imageUri
            };

            addItem(foundItem);

            console.log(foundItem);

            setItemName('');
            setDescription('');
            setLocation('');
            setImageUri(null);
        }
    };

    return (
        <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
                Post a Found Item
            </Text>

            <Pressable
                onPress={pickImage}
                style={{
                    backgroundColor: 'lightgray',
                    padding: 15,
                    borderRadius: 10,
                    marginTop: 20
                }}
            >
                <Text>Choose from Gallery</Text>
            </Pressable>

            <Pressable
             onPress={takePhoto}
            style={{
            backgroundColor: 'lightgray',
            padding: 15,
            borderRadius: 10,
            marginTop: 10
    }}
>
    <Text>Take Photo</Text>
</Pressable>

            {/* NEW: Display the selected image */}
            {imageUri !== null && (
                <Image
                    source={{ uri: imageUri }}
                    style={{
                        width: 200,
                        height: 200,
                        borderRadius: 12,
                        marginTop: 15
                    }}
                />
            )}

            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: 'gray',
                    borderRadius: 8,
                    padding: 12,
                    width: '80%',
                    marginTop: 20
                }}
                placeholder="Enter Item Name"
                value={itemName}
                onChangeText={setItemName}
            />

            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: 'gray',
                    borderRadius: 8,
                    padding: 12,
                    width: '80%',
                    marginTop: 20,
                    height: 100,
                    textAlignVertical: 'top'
                }}
                placeholder="Enter Item Description"
                value={description}
                onChangeText={setDescription}
                multiline={true}
            />

            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: 'gray',
                    borderRadius: 8,
                    padding: 12,
                    width: '80%',
                    marginTop: 20
                }}
                placeholder="Enter location Found"
                value={location}
                onChangeText={setLocation}
            />

            {error !== '' && (
                <Text style={{
                    color: 'red',
                    fontSize: 14,
                    marginTop: 10
                }}>
                    {error}
                </Text>
            )}

            {success !== '' && (
                <Text style={{
                    color: 'green',
                    fontSize: 14,
                    marginTop: 10
                }}>
                    {success}
                </Text>
            )}

            <Text>Total items submitted: {items.length}</Text>

            <Pressable
                style={{
                    backgroundColor: 'blue',
                    padding: 15,
                    marginTop: 20,
                    borderRadius: 10
                }}
                onPress={handleSubmit}
            >
                <Text style={{ color: 'white', fontWeight: 'bold' }}>
                    Submit
                </Text>
            </Pressable>
        </View>
    );
}