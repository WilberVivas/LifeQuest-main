# Ejemplos de Uso de Componentes

## 1. ProgressBar

### Uso Básico
```tsx
import { ProgressBar } from '../components/common/ProgressBar';

// Barra de progreso simple
<ProgressBar value={0.75} />

// Barra personalizada
<ProgressBar 
  value={progress}
  height={12}
  color="#FF6B6B"
  backgroundColor="#E5E7EB"
  animated={true}
  animationDuration={1000}
/>
```

### Props
- `value`: número entre 0 y 1 (requerido)
- `height`: altura de la barra (default: 8)
- `color`: color de la barra de progreso (default: PRIMARY)
- `backgroundColor`: color del fondo (default: BORDER)
- `animated`: animar el cambio de valor (default: true)
- `animationDuration`: duración de la animación (default: 500)

## 2. SearchBar

### Uso Básico
```tsx
import { useState } from 'react';
import { SearchBar } from '../components/common/SearchBar';

const [searchQuery, setSearchQuery] = useState('');

<SearchBar
  value={searchQuery}
  onChangeText={setSearchQuery}
  placeholder="Search habits..."
  onClear={() => console.log('Search cleared')}
/>
```

### Props
- `value`: texto de búsqueda (requerido)
- `onChangeText`: función para manejar cambios (requerido)
- `placeholder`: texto placeholder (default: "Search...")
- `style`: estilos adicionales
- `onClear`: función opcional cuando se limpia la búsqueda

## 3. EmptyState

### Uso Básico
```tsx
import { EmptyState } from '../components/common/EmptyState';

// Estado vacío simple
<EmptyState
  title="No Habits Found"
  description="Start by creating your first habit to begin your journey."
/>

// Con acción
<EmptyState
  icon="habits"
  title="No Habits Yet"
  description="Create your first habit to start building healthy routines."
  actionLabel="Create Habit"
  onAction={() => navigation.navigate('CreateHabit')}
/>
```

### Props
- `title`: título del estado vacío (requerido)
- `description`: descripción del estado vacío (requerido)
- `actionLabel`: etiqueta del botón de acción (opcional)
- `onAction`: función del botón de acción (opcional)
- `style`: estilos adicionales
- `icon`: tipo de icono ('search', 'habits', 'progress', 'default')

## 4. FloatingActionButton (FAB)

### Uso Básico
```tsx
import { FloatingActionButton } from '../components/common/FloatingActionButton';

<FloatingActionButton
  onPress={() => navigation.navigate('CreateHabit')}
/>

// Personalizado
<FloatingActionButton
  onPress={handleAction}
  icon="pencil"
  size={28}
  color="#FFFFFF"
  style={{ bottom: 100 }}
/>
```

### Props
- `onPress`: función al presionar (requerido)
- `icon`: nombre del icono de MaterialCommunityIcons (default: "plus")
- `size`: tamaño del icono (default: 24)
- `color`: color del icono (default: SURFACE)
- `style`: estilos adicionales
- `disabled`: deshabilitar el botón

## 5. FilterBar

### Uso Básico
```tsx
import { useState } from 'react';
import { FilterBar } from '../components/habits/FilterBar';
import type { HabitCategory, HabitDifficulty } from '../../types';

const [selectedCategory, setSelectedCategory] = useState<HabitCategory | undefined>();
const [selectedDifficulty, setSelectedDifficulty] = useState<HabitDifficulty | undefined>();

<FilterBar
  selectedCategory={selectedCategory}
  selectedDifficulty={selectedDifficulty}
  onCategoryChange={setSelectedCategory}
  onDifficultyChange={setSelectedDifficulty}
  onReset={() => {
    setSelectedCategory(undefined);
    setSelectedDifficulty(undefined);
  }}
/>
```

### Props
- `selectedCategory`: categoría seleccionada (opcional)
- `selectedDifficulty`: dificultad seleccionada (opcional)
- `onCategoryChange`: función para cambio de categoría (requerido)
- `onDifficultyChange`: función para cambio de dificultad (requerido)
- `onReset`: función para resetear filtros (requerido)

## 6. HabitCard

### Uso Básico
```tsx
import { HabitCard } from '../components/habits/HabitCard';
import type { Habit } from '../../types';

const mockHabit: Habit = {
  id: '1',
  userId: 'user1',
  name: 'Morning Workout',
  category: 'physical',
  difficulty: 3,
  verificationType: 'self',
  maxDailyCompletions: 1,
  streakCount: 7,
  baseXp: 200,
  baseGold: 66,
  baseTimeTokens: 2,
  createdAt: new Date(),
  updatedAt: new Date(),
  isActive: true,
};

<HabitCard
  habit={mockHabit}
  onComplete={(habitId) => console.log('Completing habit:', habitId)}
  onPress={(habit) => navigation.navigate('HabitDetail', { habitId: habit.id })}
  progress={0.23} // 23% progress
  isCompletedToday={false}
/>
```

### Props
- `habit`: objeto de hábito (requerido)
- `onComplete`: función al completar (requerido)
- `onPress`: función al presionar la tarjeta (opcional)
- `progress`: progreso del hábito (0-1, default: 0)
- `isCompletedToday`: si está completado hoy (default: false)

## Integración en HabitsScreen

Los componentes se integran de la siguiente manera en la pantalla de hábitos:

```tsx
// Estructura de la pantalla
<SafeAreaView>
  {/* Header */}
  <Header />
  
  {/* SearchBar */}
  <SearchBar />
  
  {/* FilterBar */}
  <FilterBar />
  
  {/* Lista de hábitos */}
  <FlatList
    data={filteredHabits}
    renderItem={({ item }) => (
      <HabitCard
        habit={item}
        onComplete={handleComplete}
        onPress={handlePress}
      />
    )}
    ListEmptyComponent={EmptyState}
  />
  
  {/* FloatingActionButton */}
  <FloatingActionButton onPress={handleCreateHabit} />
</SafeAreaView>
```

## Estados de Carga y Error

Todos los componentes manejan estados de carga y error:

### Loading State
- Muestra indicador de carga cuando `isLoading = true`
- Deshabilita interacciones durante carga
- Mantiene la estructura UI visible

### Error State
- Muestra mensaje de error cuando `error` existe
- Proporciona acciones de recuperación
- Log de errores para debugging

### Empty State
- Muestra EmptyState cuando no hay datos
- Proporciona acciones contextuales
- Diferentes mensajes según el contexto

## Animaciones

Los componentes incluyen animaciones suaves:

- **HabitCard**: Animación de completado con cambio de color
- **ProgressBar**: Animación suave de progreso
- **FloatingActionButton**: Efecto de presión con spring
- **SearchBar**: Animación de focus con borde
- **FilterBar**: Modal deslizante con animación

## Personalización

Todos los componentes aceptan estilos adicionales vía prop `style` y usan el sistema de temas centralizado en `UI_CONFIG` para mantener consistencia visual.