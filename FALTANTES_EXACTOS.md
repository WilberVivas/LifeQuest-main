# LISTA DE FALTANTES EXACTOS - LifeQuest Frontend

## 📁 ARCHIVOS NUEVOS A CREAR

### ESTRUCTURA BASE (7 archivos)
```
/mnt/okcomputer/output/
├── package.json
├── app.json
├── tsconfig.json
├── babel.config.js
├── metro.config.js
├── .env
└── App.tsx
```

### NAVEGACIÓN (4 archivos)
```
/src/navigation/
├── RootNavigator.tsx
├── TabNavigator.tsx
├── AuthNavigator.tsx
└── types.ts
```

### CONFIGURACIÓN (3 archivos)
```
/src/config/
├── firebase.ts
├── constants.ts
└── theme.ts
```

### STORE/ESTADO (8 archivos)
```
/src/store/
├── index.ts
├── hooks.ts
├── slices/
│   ├── userSlice.ts
│   ├── avatarSlice.ts
│   ├── habitsSlice.ts
│   ├── economySlice.ts
│   └── progressSlice.ts
```

### SERVICIOS (6 archivos)
```
/src/services/
├── authService.ts
├── firestoreService.ts
├── avatarService.ts
├── habitService.ts
├── economyService.ts
└── progressService.ts
```

### TIPOS/INTERFACES (2 archivos)
```
/src/types/
├── index.ts
└── navigation.ts
```

### UTILIDADES (5 archivos)
```
/src/utils/
├── avatarAnimations.ts
├── xpCalculations.ts
├── habitVerification.ts
├── dateHelpers.ts
└── validation.ts
```

### PANTALLAS PRINCIPALES (12 archivos)
```
/src/screens/
├── auth/
│   ├── LoginScreen.tsx
│   └── RegisterScreen.tsx
├── main/
│   ├── DashboardScreen.tsx
│   ├── HabitsScreen.tsx
│   ├── AvatarScreen.tsx
│   ├── StoreScreen.tsx
│   └── ProgressScreen.tsx
├── habit/
│   ├── CreateHabitScreen.tsx
│   └── HabitDetailScreen.tsx
└── ProfileScreen.tsx
```

### COMPONENTES REUTILIZABLES (15 archivos)
```
/src/components/
├── common/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Modal.tsx
│   └── LoadingSpinner.tsx
├── avatar/
│   ├── AvatarDisplay.tsx
│   ├── StatsBars.tsx
│   └── LevelProgress.tsx
├── habits/
│   ├── HabitCard.tsx
│   ├── HabitList.tsx
│   ├── HabitCompletionModal.tsx
│   └── HabitVerificationModal.tsx
├── store/
│   ├── StoreItem.tsx
│   └── CurrencyDisplay.tsx
└── progress/
    ├── AchievementCard.tsx
    └── ProgressChart.tsx
```

### HOOKS PERSONALIZADOS (4 archivos)
```
/src/hooks/
├── useAuth.ts
├── useAvatar.ts
├── useHabits.ts
└── useEconomy.ts
```

### DATOS MOCK Y CONSTANTES (3 archivos)
```
/src/data/
├── storeItems.ts
├── achievements.ts
└── habitCategories.ts
```

## ✏️ ARCHIVOS A MODIFICAR/EXTENDER

### ARCHIVOS EXISTENTES (0 archivos actualmente)
- No hay archivos existentes para modificar

### ARCHIVOS A ACTUALIZAR EN EL FUTURO
- `package.json` - Agregar nuevas dependencias
- `app.json` - Configuración de producción
- `.env` - Variables de entorno de producción

## 🔧 INTEGRACIONES FIRESTORE

### COLECCIONES A CREAR
1. **users** - Documentos de usuario
2. **avatar_states** - Estado del avatar por usuario
3. **habits** - Hábitos por usuario
4. **habit_completions** - Completados por hábito
5. **economy_balance** - Balance económico por usuario
6. **temptation_uses** - Uso de tentaciones
7. **achievements** - Logros desbloqueados

### FUNCIONES CLOUD A IMPLEMENTAR
1. **calculateXP** - Cálculo de XP con multiplicadores
2. **updateStreaks** - Actualización de rachas
3. **processTemptation** - Procesar uso de tentación
4. **checkAchievements** - Verificar nuevos logros
5. **dailyReset** - Reset diario de límites

## 📱 INTEGRACIONES NATIVAS

### PERMISOS NECESARIOS
- **Cámara** - Para verificación con foto
- **Galería** - Para seleccionar fotos
- **Notificaciones** - Para recordatorios
- **Health Kit** - Para datos de salud (iOS)
- **Google Fit** - Para datos de salud (Android)

### PAQUETES NATIVOS A INSTALAR
```bash
# Firebase
npm install firebase
npm install @react-native-firebase/app
npm install @react-native-firebase/auth
npm install @react-native-firebase/firestore
npm install @react-native-firebase/storage

# Cámara y medios
npm install react-native-image-picker
npm install react-native-permissions

# Notificaciones
npm install @react-native-firebase/messaging
npm install react-native-push-notification

# Health data
npm install react-native-health
npm install react-native-google-fit

# Animaciones
npm install react-native-reanimated
npm install react-native-gesture-handler
npm install react-native-svg
```

## 🎨 ASSETS NECESARIOS

### SPRITES DEL AVATAR
- Avatar base (32x32 px)
- 8 estados de animación
- 5 niveles de cada stat visual
- Variaciones por nivel de energía
- Efectos especiales (brillo, aura, etc.)

### ICONOS E IMAGENES
- Iconos de categorías de hábitos (5)
- Iconos de estadísticas (5)
- Items de tienda (20+)
- Logros y badges (15+)
- Fondos y decoraciones

### SONIDOS Y MÚSICA
- Sonido de completado de hábito
- Sonido de nivel up
- Sonido de compra en tienda
- Música de fondo (opcional)
- Efectos de interfaz

## 📊 MÉTRICAS Y ANALÍTICAS

### EVENTOS A RASTREAR
- `habit_completed` - Hábito completado
- `level_up` - Subida de nivel
- `item_purchased` - Compra en tienda
- `temptation_used` - Tentación usada
- `streak_broken` - Racha rota
- `achievement_unlocked` - Logro desbloqueado

### USER PROPERTIES
- Nivel actual
- Total XP
- Hábitos activos
- Días desde registro
- Frecuencia de uso

## 🔒 SEGURIDAD Y PRIVACIDAD

### VALIDACIONES NECESARIAS
- Validación de entrada de usuario
- Sanitización de datos
- Rate limiting en APIs
- Encriptación de datos sensibles

### COMPLIANCE
- GDPR compliance
- Términos de servicio
- Política de privacidad
- Consentimiento de datos

## 🚀 OPTIMIZACIONES FUTURAS

### PERFORMANCE
- Lazy loading de componentes
- Imagenes optimizadas
- Cache inteligente
- Bundle splitting

### EXPERIENCIA DE USUARIO
- Onboarding mejorado
- Tutoriales interactivos
- Personalización avanzada
- Modo offline completo

### FEATURES AVANZADOS
- Realidad aumentada
- Integración con más wearables
- Social features avanzados
- Contenido generado por IA