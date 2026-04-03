import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useAppStore } from '../store/appStore';
import ProgressCircle from '../components/ProgressCircle';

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
    <View style={{ flex: 1, backgroundColor: '#F5F8FC', padding: 20, paddingTop: 60 }}>
      <View style={{ marginBottom: 24 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#17324D' }}>
          {greeting}, Rodrigo
        </Text>

        <Text style={{ fontSize: 16, color: '#6E8197', marginTop: 6 }}>
          Hoje é {capitalizedDate}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: '#FFFFFF',
          padding: 16,
          borderRadius: 16,
          marginBottom: 24,
          borderWidth: 1,
          borderColor: '#E3EAF3',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View style={{ flex: 1, paddingRight: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#17324D', marginBottom: 6 }}>
            Seu progresso hoje
          </Text>

          <Text style={{ fontSize: 14, color: '#6E8197', marginBottom: 8 }}>
            {completedHabits} de {totalHabits} hábitos concluídos
          </Text>

          <Text style={{ fontSize: 13, color: '#4F8EF7', fontWeight: '600' }}>
            Continue assim 🚀
          </Text>
        </View>

        <ProgressCircle percentage={progressPercentage} />
      </View>

      <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#17324D', marginBottom: 12 }}>
        Meus Hábitos
      </Text>

      <FlatList
        data={habits}
        keyExtractor={(habit) => habit.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: habit }) => (
          <View
            style={{
              backgroundColor: '#FFFFFF',
              padding: 16,
              borderRadius: 16,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: '#E3EAF3',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 17, fontWeight: 'bold', color: '#17324D' }}>
                {habit.icon} {habit.name}
              </Text>

              <Text style={{ fontSize: 14, color: '#6E8197', marginTop: 6 }}>
                {habit.frequency} • {habit.time}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => toggleHabit(habit.id)}
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                borderWidth: 2,
                borderColor: '#4F8EF7',
                backgroundColor: habit.completed ? '#4F8EF7' : '#FFFFFF',
                justifyContent: 'center',
                alignItems: 'center',
                marginLeft: 16,
              }}
            >
              {habit.completed && (
                <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 }}>
                  ✓
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

export default HomeScreen;