import { View, Text, ScrollView, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { ScanText, FileSearch, Zap, Sparkles } from 'lucide-react-native';

export default function Home() {
    return (
        <ScrollView className="flex-1 bg-white">
            <View className="items-center justify-start pt-20 pb-10 px-4">

                <View className="flex-row items-center mb-6 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100">
                    <Sparkles size={16} color="#4f46e5" />
                    <Text className="text-indigo-600 text-sm font-semibold tracking-wide ml-2 uppercase">Next-Gen Analysis</Text>
                </View>

                <Text className="text-4xl font-extrabold text-gray-900 text-center mb-4 leading-tight">
                    Experience liftoff with{"\n"}
                    <Text className="text-indigo-600">VisionHire AI</Text>
                </Text>

                <Text className="text-lg text-gray-600 text-center px-4 mb-10 font-medium">
                    Extract editable text from any image or document, and scan your resume against job requirements using our advanced AI engines.
                </Text>

                <View className="w-full gap-4 mt-2 mb-10">
                    <Link href="/ocr" asChild>
                        <Pressable className="w-full py-4 bg-gray-900 rounded-full flex-row items-center justify-center">
                            <ScanText size={24} color="white" />
                            <Text className="text-white font-bold text-lg ml-2">Use OCR Extractor</Text>
                        </Pressable>
                    </Link>
                    <Link href="/ats" asChild>
                        <Pressable className="w-full py-4 bg-white border-2 border-gray-200 rounded-full flex-row items-center justify-center">
                            <FileSearch size={24} color="#9333ea" />
                            <Text className="text-gray-900 font-bold text-lg ml-2">Analyze Resume</Text>
                        </Pressable>
                    </Link>
                </View>

                <View className="gap-6 w-full">
                    <View className="p-6 bg-white border border-gray-200 rounded-3xl">
                        <View className="w-12 h-12 bg-indigo-50 rounded-xl mb-4 items-center justify-center">
                            <ScanText size={24} color="#4f46e5" />
                        </View>
                        <Text className="text-xl font-bold text-gray-900 mb-2">Image Text Extraction</Text>
                        <Text className="text-gray-600">Upload any image and instantly extract the text using powerful OCR technology.</Text>
                    </View>

                    <View className="p-6 bg-white border border-gray-200 rounded-3xl">
                        <View className="w-12 h-12 bg-purple-50 rounded-xl mb-4 items-center justify-center">
                            <FileSearch size={24} color="#9333ea" />
                        </View>
                        <Text className="text-xl font-bold text-gray-900 mb-2">ATS Resume Analyzer</Text>
                        <Text className="text-gray-600">Compare your resume against required job skills and get an instant ATS match score.</Text>
                    </View>

                    <View className="p-6 bg-white border border-gray-200 rounded-3xl">
                        <View className="w-12 h-12 bg-amber-50 rounded-xl mb-4 items-center justify-center">
                            <Zap size={24} color="#f59e0b" />
                        </View>
                        <Text className="text-xl font-bold text-gray-900 mb-2">Fast AI Processing</Text>
                        <Text className="text-gray-600">Everything runs seamlessly via our highly optimized backend microservice architecture.</Text>
                    </View>
                </View>

            </View>
        </ScrollView>
    );
}
