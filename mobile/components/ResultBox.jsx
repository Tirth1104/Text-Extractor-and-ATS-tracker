import React from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { Copy } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';

export default function ResultBox({ text, confidence }) {
    const handleCopy = async () => {
        await Clipboard.setStringAsync(text);
        Alert.alert('Copied', 'Text copied to clipboard!');
    };

    if (!text) return null;

    return (
        <View className="w-full mt-6 bg-white border border-gray-200 rounded-xl shadow-sm flex-1 min-h-[300px]">
            <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50 rounded-t-xl">
                <View className="flex-row items-center">
                    <Text className="font-semibold text-gray-700">Extracted Text</Text>
                    {confidence && (
                        <Text className="ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                            {confidence}% Accuracy
                        </Text>
                    )}
                </View>
                <View className="flex-row gap-2">
                    <Pressable onPress={handleCopy} className="p-2 border border-gray-200 rounded-lg">
                        <Copy size={16} color="#4b5563" />
                    </Pressable>
                </View>
            </View>
            <View className="flex-1 p-4 bg-white rounded-b-xl">
                <TextInput
                    multiline
                    className="flex-1 text-gray-700 text-base"
                    editable={false}
                    value={text}
                    textAlignVertical="top"
                />
            </View>
        </View>
    );
}
