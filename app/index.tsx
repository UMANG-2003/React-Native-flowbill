import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-blue-500">WELCOME UMANG</Text>
      <Link
        href="/onboarding"
        className="mt-4 text-lg border bg-purple-50 border-blue-500 px-4 py-2 rounded"
      >
        Go to Onboarding
      </Link>
    </View>
  );
}
