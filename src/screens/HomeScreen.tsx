import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import ProgressCircle from '../components/ProgressCircle';

function HomeScreen() {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Beber água', icon: '💧', frequency: 'Diariamente', time: '08:00', completed: false },
    { id: 2, name: 'Exercitar-se', icon: '🏃', frequency: '3x por semana', time: '18:00', completed: false },
    { id: 3, name: 'Meditar', icon: '🧘', frequency: '1x por dia', time: '07:00', completed: false },
    { id: 4, name: 'Ler 10 páginas', icon: '📖', frequency: 'Diariamente', time: '21:00', completed: false },
  ]);

  const toggleHabit = (id: number) => {
    setHabits((prevHabits) =>
      prevHabits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  const totalHabits = habits.length;
  const completedHabits = habits.filter((habit) => habit.completed).length;
  const progressPercentage =
    totalHabits === 0 ? 0 : (completedHabits / totalHabits) * 100;

  return (
    <View style={{ flex: 1, backgroundColor: '#F5F8FC', padding: 20, paddingTop: 60 }}>
      <View style={{ marginBottom: 24 }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#17324D' }}>
          Bom dia, Rodrigo
        </Text>

        <Text style={{ fontSize: 16, color: '#6E8197', marginTop: 6 }}>
          Hoje é terça-feira, 31 de março de 2026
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