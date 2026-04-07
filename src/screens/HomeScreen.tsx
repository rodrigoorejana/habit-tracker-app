import { FlatList, Text, StyleSheet } from 'react-native';
import { useAppStore } from '../store/appStore';
import ProgressCard from '../components/ProgressCard';
import HabitCard from '../components/HabitCard';
import ScreenHeader from '../components/ScreenHeader';
import { SafeAreaView } from 'react-native-safe-area-context';

function HomeScreen() {
  const habits = useAppStore((state) => state.habits);
  const toggleHabit = useAppStore((state) => state.toggleHabit);

  const totalHabits = habits.length;
  const completedHabits = habits.filter((habit) => habit.completed).length;
  const progressPercentage =
    totalHabits === 0 ? 0 : (completedHabits / totalHabits) * 100;

  const currentDate = new Date();
  const currentHour = currentDate.getHours();

  const greeting =
    currentHour < 12 ? 'Bom dia' : currentHour < 18 ? 'Boa tarde' : 'Boa noite';

  const formattedDate = currentDate.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const capitalizedDate =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        greeting={greeting}
        name="Rodrigo"
        date={capitalizedDate}
      />

      <ProgressCard
        completedHabits={completedHabits}
        totalHabits={totalHabits}
        progressPercentage={progressPercentage}
      />

      <Text style={styles.sectionTitle}>Meus Hábitos</Text>

      <FlatList
  data={habits}
  keyExtractor={(habit) => habit.id.toString()}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: 100 }}
  renderItem={({ item: habit }) => (
    <HabitCard habit={habit} onToggle={toggleHabit} />
  )}
/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#17324D',
    marginBottom: 12,
  },
});

export default HomeScreen;