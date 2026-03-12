import React, { useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Alert, Pressable } from 'react-native';
import UploadArea from '../components/UploadArea';
import ResultBox from '../components/ResultBox';
import axios from 'axios';

// IMPORTANT: Replace with your local machine's IP address and node backend port (default: 3000 for the node server that proxies to python)
// Usually you can find your IP by running `ipconfig` (Windows) or `ifconfig` (Mac/Linux).
const API_URL = 'http://192.168.1.100:3000/api/upload';

export default function OCRPage() {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setResult(null);
  };

  const handleClear = () => {
    setFile(null);
    setResult(null);
  };

  const handleExtractText = async () => {
    if (!file) return;
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      formData.append('image', {
        uri: file.uri,
        name: file.name || 'upload.jpg',
        type: file.type || 'image/jpeg'
      });

      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setResult(response.data);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', error.message || 'Failed to extract text. Make sure API_URL points to your computer IP and the server is running limitlessly.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white px-4 pt-6">
      <View className="mb-8 items-center">
        <Text className="text-3xl font-extrabold text-gray-900 mb-2">Text Extractor</Text>
        <Text className="text-gray-500 text-center">Upload an image or document to extract text magically.</Text>
      </View>

      {!file ? (
        <UploadArea onFileSelect={handleFileSelect} />
      ) : (
        <View className="flex-1 pb-10">
          <View className="flex-row justify-between items-center mb-4 border border-gray-200 p-4 rounded-xl bg-gray-50">
            <Text className="font-semibold text-gray-800 flex-1 mr-2" numberOfLines={1}>File: {file.name || 'Attached'}</Text>
            <Pressable onPress={handleClear} className="px-3 py-1 bg-gray-200 rounded-md">
              <Text className="text-gray-700">Clear</Text>
            </Pressable>
          </View>

          {!result && !isProcessing && (
            <Pressable 
              onPress={handleExtractText} 
              className="w-full bg-indigo-600 py-4 rounded-xl items-center shadow-sm mt-4"
            >
              <Text className="text-white font-bold text-lg">Extract Text Now</Text>
            </Pressable>
          )}

          {isProcessing && (
            <View className="py-10 items-center justify-center bg-indigo-50 rounded-xl border border-indigo-100 mt-4">
              <ActivityIndicator size="large" color="#4f46e5" className="mb-4" />
              <Text className="text-indigo-800 font-medium text-lg">Extracting text...</Text>
              <Text className="text-indigo-600/70 mt-2">This may take a moment.</Text>
            </View>
          )}

          {result && !isProcessing && (
            <ResultBox text={result.text} confidence={result.confidence} />
          )}

          {result && (
            <Pressable 
              onPress={handleClear} 
              className="mt-6 py-3 bg-gray-100 border border-gray-300 rounded-lg items-center"
            >
              <Text className="text-gray-700 font-medium">Process Another File</Text>
            </Pressable>
          )}
        </View>
      )}
    </ScrollView>
  );
}
