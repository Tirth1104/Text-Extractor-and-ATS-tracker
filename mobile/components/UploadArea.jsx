import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { UploadCloud } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';

export default function UploadArea({ onFileSelect }) {
    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: false,
            quality: 1,
        });
        if (!result.canceled && result.assets && result.assets.length > 0) {
            onFileSelect({ uri: result.assets[0].uri, type: 'image/jpeg', name: 'upload.jpg' });
        }
    };

    const pickDocument = async () => {
        let result = await DocumentPicker.getDocumentAsync({
            type: 'application/pdf',
        });
        if (!result.canceled && result.assets && result.assets.length > 0) {
            onFileSelect({ uri: result.assets[0].uri, type: 'application/pdf', name: result.assets[0].name });
        }
    };

    return (
        <View className="border-2 border-dashed border-gray-300 rounded-xl p-8 items-center justify-center bg-gray-50 mb-6">
            <View className="p-4 rounded-full mb-4 bg-white shadow-sm">
                <UploadCloud size={40} color="#9ca3af" />
            </View>
            <Text className="text-lg font-semibold text-gray-800 mb-4 text-center">
                Select a file to upload
            </Text>
            <View className="flex-row gap-4 w-full">
                <Pressable onPress={pickImage} className="flex-1 bg-indigo-600 py-3 rounded-lg items-center">
                    <Text className="text-white font-bold">Pick Image</Text>
                </Pressable>
                <Pressable onPress={pickDocument} className="flex-1 bg-purple-600 py-3 rounded-lg items-center">
                    <Text className="text-white font-bold">Pick PDF</Text>
                </Pressable>
            </View>
        </View>
    );
}
