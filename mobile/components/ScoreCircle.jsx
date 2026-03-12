import React from 'react';
import { View, Text } from 'react-native';

export default function ScoreCircle({ score = 0 }) {
    const isHigh = score >= 80;
    const isMed = score >= 50 && score < 80;

    const color = isHigh ? 'text-green-600' : isMed ? 'text-amber-600' : 'text-red-600';
    const bgColor = isHigh ? 'bg-green-100' : isMed ? 'bg-amber-100' : 'bg-red-100';
    const borderColor = isHigh ? 'border-green-500' : isMed ? 'border-amber-500' : 'border-red-500';

    return (
        <View className={`w-36 h-36 rounded-full border-8 items-center justify-center ${bgColor} ${borderColor}`}>
            <Text className={`text-4xl font-extrabold ${color}`}>{score}%</Text>
        </View>
    );
}
