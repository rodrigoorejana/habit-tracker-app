import { create } from 'zustand';

type Habit = {
  id: number;
  name: string;
  icon: string;
  frequency: string;
  time: string;
  completed: boolean;
};

type AppStore = {
  habits: Habit[];
  toggleHabit: (id: number) => void;
};

export const useAppStore = create<AppStore>((set) => ({
  habits: [
    { id: 1, name: 'Beber água', icon: '💧', frequency: 'Diariamente', time: '08:00', completed: false },
    { id: 2, name: 'Exercitar-se', icon: '🏃', frequency: '3x por semana', time: '18:00', completed: false },
    { id: 3, name: 'Meditar', icon: '🧘', frequency: '1x por dia', time: '07:00', completed: false },
    { id: 4, name: 'Ler 10 páginas', icon: '📖', frequency: 'Diariamente', time: '21:00', completed: false },
  ],

  toggleHabit: (id) =>
    set((state) => ({
      habits: state.habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      ),
    })),
}));