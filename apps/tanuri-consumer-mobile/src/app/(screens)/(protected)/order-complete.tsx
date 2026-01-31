import { useRouter } from "expo-router";
import { ChevronLeft, CircleCheckBig } from "lucide-react-native";
import ScreenWrapper from "@/components/presenters/PageWrapper";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";

const OrderComplete = () => {
  const router = useRouter();
  return (
    <ScreenWrapper>
      <View
        style={{
          display: "flex",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
        }}
      >
        <Icon name={CircleCheckBig} color="green" size={40} />
        <Text>Order Complete</Text>
        <Button
          style={{
            marginTop: 30,
          }}
          onPress={() => router.push("/(screens)/(protected)/(tabs)/home")}
        >
          Go Back Home
        </Button>
      </View>
    </ScreenWrapper>
  );
};

export default OrderComplete;
