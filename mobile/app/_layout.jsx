import { Stack } from 'expo-router';
import '../global.css';

export default function Layout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="ocr" options={{ title: 'Text Extractor', headerShown: true }} />
            <Stack.Screen name="ats" options={{ title: 'ATS Analyzer', headerShown: true }} />
        </Stack>
    );
}
