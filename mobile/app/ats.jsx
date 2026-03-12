import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { FileUp, FileText, CheckCircle2, XCircle, Lightbulb } from 'lucide-react-native';
import ScoreCircle from '../components/ScoreCircle';
import * as DocumentPicker from 'expo-document-picker';
import axios from 'axios';

const JOB_ROLES = [
  "Full Stack Developer", "Frontend Developer", "Backend Developer",
  "Data Analyst", "Machine Learning Engineer", "DevOps Engineer", "Mobile App Developer"
];

// IMPORTANT: Replace with your local machine's IP access address. Node default port is 3000.
const API_URL = 'http://192.168.1.100:3000/api/ats/analyze'; 

export default function ATSPage() {
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [jobRole, setJobRole] = useState(JOB_ROLES[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const pickDocument = async () => {
    let result = await DocumentPicker.getDocumentAsync({
      type: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setFile({
        uri: result.assets[0].uri,
        name: result.assets[0].name,
        type: result.assets[0].mimeType || 'application/pdf'
      });
      setResumeText('');
    }
  };

  const handleAnalyze = async () => {
    if (!file && !resumeText.trim()) {
      Alert.alert('Error', 'Please upload a resume or paste your resume text.');
      return;
    }
    
    setIsAnalyzing(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('job_role', jobRole);
      
      if (file) {
        formData.append('resume_file', {
          uri: file.uri,
          name: file.name,
          type: file.type
        });
      } else {
        formData.append('resume_text', resumeText);
      }

      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setResult(response.data);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', error.response?.data?.error || error.message || 'Error communicating with server.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white px-4 pt-6 pb-12">
      <View className="mb-8 items-center">
        <Text className="text-3xl font-extrabold text-gray-900 mb-2 text-center">ATS Analyzer</Text>
        <Text className="text-gray-500 text-center">Compare your resume against job requirements.</Text>
      </View>

      <View className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-8">
        <View className="flex-row items-center mb-4">
          <FileText size={20} color="#4f46e5" />
          <Text className="text-lg font-bold text-gray-900 ml-2">1. Provide Resume</Text>
        </View>

        <Pressable 
          onPress={pickDocument} 
          className={`border-2 border-dashed rounded-xl p-6 items-center justify-center mb-6 
            ${file ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-white'}`}
        >
          {file ? (
             <View className="items-center">
               <FileText size={40} color="#3b82f6" className="mb-2" />
               <Text className="font-semibold text-indigo-900 text-center">{file.name}</Text>
               <Text className="text-indigo-600 mt-1">Tap to replace</Text>
             </View>
          ) : (
             <View className="items-center">
               <FileUp size={40} color="#9ca3af" className="mb-2" />
               <Text className="font-medium text-gray-700">Tap to select PDF/DOCX</Text>
             </View>
          )}
        </Pressable>

        <View className="flex-row items-center mb-6">
          <View className="flex-1 h-px bg-gray-300" />
          <Text className="mx-4 text-gray-400 font-bold">OR PASTE TEXT</Text>
          <View className="flex-1 h-px bg-gray-300" />
        </View>

        <TextInput
          multiline
          className={`h-32 p-4 border rounded-xl bg-white mb-6 text-gray-900 ${file ? 'border-gray-200 bg-gray-100 text-gray-400' : 'border-gray-300'}`}
          placeholder="Paste your resume here..."
          value={resumeText}
          onChangeText={setResumeText}
          editable={!file}
          textAlignVertical="top"
        />

        <View className="flex-row items-center mb-4">
          <Lightbulb size={20} color="#9333ea" />
          <Text className="text-lg font-bold text-gray-900 ml-2">2. Target Role</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-8 flex-row">
          {JOB_ROLES.map(role => (
            <Pressable 
              key={role} 
              onPress={() => setJobRole(role)}
              className={`px-4 py-2 rounded-full mr-3 border ${jobRole === role ? 'bg-purple-600 border-purple-600' : 'bg-white border-gray-300'}`}
            >
              <Text className={jobRole === role ? 'text-white font-bold' : 'text-gray-700 font-medium'}>{role}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Pressable 
          onPress={handleAnalyze} 
          disabled={isAnalyzing || (!file && !resumeText.trim())}
          className={`w-full py-4 rounded-xl items-center flex-row justify-center ${isAnalyzing || (!file && !resumeText.trim()) ? 'bg-gray-300' : 'bg-gray-900'}`}
        >
          {isAnalyzing ? (
            <>
              <ActivityIndicator color="white" />
              <Text className="text-white font-bold ml-2">Analyzing...</Text>
            </>
          ) : (
            <Text className="text-white font-bold text-lg">Analyze ATS Match</Text>
          )}
        </Pressable>
      </View>

      {/* Results Section */}
      {result && (
        <View className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-10">
          <View className="items-center mb-8">
            <ScoreCircle score={result.score} />
            <Text className="text-2xl font-bold text-gray-900 mt-4">Analysis Complete</Text>
            <Text className="text-gray-600 text-center mt-2">
              Your resume has a <Text className="font-bold text-gray-900">{result.score}%</Text> match. 
              {result.score >= 80 ? ' Great job!' : ' Keep improving!'}
            </Text>
          </View>

          <View className="bg-green-50 p-4 border border-green-200 rounded-xl mb-6">
            <View className="flex-row items-center mb-3">
              <CheckCircle2 size={18} color="#16a34a" />
              <Text className="font-bold text-green-800 ml-2">Matched Skills</Text>
            </View>
            {Object.keys(result.matched_skills || {}).map(category => (
              <View key={category} className="mb-2">
                <Text className="text-xs font-bold text-green-700 uppercase mb-1">{category}</Text>
                <View className="flex-row flex-wrap gap-2 gap-y-2">
                  {result.matched_skills[category].map((skill, idx) => (
                    <Text key={idx} className="bg-green-200 text-green-800 px-2 py-1 rounded-md text-xs">{skill}</Text>
                  ))}
                </View>
              </View>
            ))}
          </View>

          <View className="bg-red-50 p-4 border border-red-200 rounded-xl mb-6">
            <View className="flex-row items-center mb-3">
              <XCircle size={18} color="#dc2626" />
              <Text className="font-bold text-red-800 ml-2">Missing Skills</Text>
            </View>
            {Object.keys(result.missing_skills || {}).map(category => (
              <View key={category} className="mb-2">
                <Text className="text-xs font-bold text-red-700 uppercase mb-1">{category}</Text>
                <View className="flex-row flex-wrap gap-2 gap-y-2">
                  {result.missing_skills[category].map((skill, idx) => (
                    <Text key={idx} className="bg-red-200 text-red-800 px-2 py-1 rounded-md text-xs">{skill}</Text>
                  ))}
                </View>
              </View>
            ))}
            {Object.keys(result.missing_skills || {}).length === 0 && (
              <Text className="text-red-700">All required skills found!</Text>
            )}
          </View>

          <View className="bg-amber-50 p-4 border border-amber-200 rounded-xl mb-4">
            <View className="flex-row items-center mb-3">
              <Lightbulb size={18} color="#d97706" />
              <Text className="font-bold text-amber-900 ml-2">Suggestions</Text>
            </View>
            {result.suggestions?.map((item, index) => (
              <Text key={index} className="text-amber-800 mb-1 leading-5">• {item}</Text>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}
