import { Stack, Redirect } from 'expo-router';
import { useAuth } from '../../hooks/useAuth';
import { View, ActivityIndicator } from 'react-native';
import { Theme } from '../../constants/theme';

export default function AppLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Theme.colors.background,
        },
        headerShadowVisible: false,
        headerTintColor: Theme.colors.text,
        contentStyle: {
          backgroundColor: Theme.colors.background,
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="create-room" options={{ title: 'Create Room', presentation: 'modal' }} />
      <Stack.Screen name="room/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="room/add-expense" options={{ title: 'Add Expense', presentation: 'modal' }} />
      <Stack.Screen name="room/settle" options={{ title: 'Settle Up', presentation: 'modal' }} />
    </Stack>
  );
}
