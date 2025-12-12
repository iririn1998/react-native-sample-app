import { Ionicons } from '@expo/vector-icons';
import { ScrollView, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Avatar,
  Button,
  Card,
  H2,
  H4,
  Paragraph,
  Separator,
  Text,
  Theme,
  XStack,
  YStack
} from 'tamagui';

export default function TabOneScreen() {
  const colorScheme = useColorScheme();

  return (
    <Theme name={colorScheme === 'dark' ? 'dark' : 'light'}>
      <YStack flex={1} backgroundColor="$background">
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
            <YStack paddingHorizontal="$4" paddingTop="$2" space="$4">
              {/* Header */}
              <XStack justifyContent="space-between" alignItems="center" marginBottom="$2">
                <YStack>
                  <H2 color="$color" fontWeight="800">Hello, User</H2>
                  <Paragraph theme="alt1" size="$3">Expected sunny weather today</Paragraph>
                </YStack>
                <Avatar circular size="$5">
                  <Avatar.Image accessibilityLabel="User Avatar" src="https://i.pravatar.cc/150?img=12" />
                  <Avatar.Fallback backgroundColor="$blue10" />
                </Avatar>
              </XStack>

              {/* Featured Card */}
              <Card
                elevate
                size="$4"
                bordered
                animation="bouncy"
                scale={0.9}
                hoverStyle={{ scale: 0.925 }}
                pressStyle={{ scale: 0.875 }}
                backgroundColor="$purple10" // Using a colored background for emphasis
                padding="$0"
                overflow="hidden"
              >
                <Card.Header padded>
                  <H2 color="white">Pro Upgrade</H2>
                  <Paragraph theme="alt2" color="$gray5">Unlock advanced analytics and more.</Paragraph>
                </Card.Header>
                <Card.Footer padded>
                  <Button backgroundColor="$yellow10" color="$purple10" icon={<Ionicons name="flash" size={16} />}>
                    Details
                  </Button>
                </Card.Footer>
                {/* Decorative circle */}
                <YStack
                  position="absolute"
                  top={-20}
                  right={-20}
                  width={100}
                  height={100}
                  borderRadius={50}
                  backgroundColor="$purple8"
                  opacity={0.5}
                />
              </Card>

              {/* Quick Actions Grid */}
              <H4 marginTop="$4" opacity={0.7}>Quick Actions</H4>
              <XStack flexWrap="wrap" gap="$3">
                {[
                  { title: 'Wallet', icon: 'wallet-outline', color: '$blue10' },
                  { title: 'Events', icon: 'calendar-outline', color: '$green10' },
                  { title: 'Stats', icon: 'bar-chart-outline', color: '$orange10' },
                  { title: 'Settings', icon: 'settings-outline', color: '$red10' },
                ].map((item, index) => (
                  <YStack
                    key={index}
                    flexBasis="48%"
                    backgroundColor="$background"
                    borderRadius="$4"
                    padding="$4"
                    alignItems="center"
                    justifyContent="center"
                    borderColor="$borderColor"
                    borderWidth={1}
                    pressStyle={{ backgroundColor: '$gray5' }}
                  >
                    <YStack
                      width={48}
                      height={48}
                      borderRadius={24}
                      backgroundColor={item.color as any}
                      alignItems="center"
                      justifyContent="center"
                      marginBottom="$2"
                    >
                      <Ionicons name={item.icon as any} size={24} color="white" />
                    </YStack>
                    <Text fontWeight="600">{item.title}</Text>
                  </YStack>
                ))}
              </XStack>

              {/* Data Section */}
              <H4 marginTop="$4" opacity={0.7}>Recent Activity</H4>
              <YStack backgroundColor="$backgroundStrong" borderRadius="$4" padding="$0" overflow="hidden">
                {[
                  { title: 'Project Alpha', sub: 'Updated 2h ago', amount: '+20%' },
                  { title: 'Meeting with Team', sub: 'Yesterday', amount: 'Done' },
                  { title: 'Subscription', sub: 'Auto-renewed', amount: '-$12' },
                ].map((item, i, arr) => (
                  <YStack key={i}>
                    <XStack padding="$4" alignItems="center" justifyContent="space-between">
                      <XStack gap="$3" alignItems="center">
                        <YStack width={8} height={8} borderRadius={4} backgroundColor="$green10" />
                        <YStack>
                          <Text fontWeight="600">{item.title}</Text>
                          <Text fontSize="$2" opacity={0.6}>{item.sub}</Text>
                        </YStack>
                      </XStack>
                      <Text fontWeight="800" opacity={0.8}>{item.amount}</Text>
                    </XStack>
                    {i < arr.length - 1 && <Separator marginHorizontal="$4" />}
                  </YStack>
                ))}
              </YStack>

            </YStack>
          </ScrollView>
        </SafeAreaView>
      </YStack>
    </Theme>
  );
}
