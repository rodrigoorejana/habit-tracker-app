import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import NewHabitScreen from '../screens/NewHabitScreen';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="NewHabit"
          component={NewHabitScreen}
          options={{ title: 'Novo Hábito' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;