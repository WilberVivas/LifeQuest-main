# LifeQuest RPG - React Native Frontend

## 🎮 Descripción

LifeQuest RPG es una aplicación móvil que transforma tu vida real en un juego de rol épico. Cada hábito saludable se convierte en una misión, y cada tentación controlada se vuelve un poder desbloqueado.

## 🚀 Características

- **Sistema de Avatar**: Tu personaje evoluciona según tus hábitos reales
- **Gamificación Completa**: XP, niveles, logros y recompensas
- **Economía Dual**: Oro y TimeTokens para diferentes tipos de recompensas
- **Sistema de Hábitos**: Verificación múltiple (self-declare, foto, wearable)
- **Tentaciones Balanceadas**: Sistema único de recompensas y penalizaciones
- **Progreso Visual**: Construye tu ciudad mientras mejoras tu vida

## 📋 Requisitos Previos

- Node.js >= 16.0.0
- npm >= 8.0.0
- Expo CLI
- Firebase Account

## 🛠️ Instalación

### 1. Clonar el Repositorio

```bash
git clone [repository-url]
cd lifequest-app
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Copia el archivo de ejemplo y configura tus variables:

```bash
cp .env.example .env
```

Edita `.env` con tus configuraciones de Firebase:

```env
# Firebase Configuration
FIREBASE_API_KEY=your_api_key_here
FIREBASE_AUTH_DOMAIN=your_auth_domain_here
FIREBASE_PROJECT_ID=your_project_id_here
FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
FIREBASE_APP_ID=your_app_id_here
FIREBASE_MEASUREMENT_ID=your_measurement_id_here

# App Configuration
APP_ENV=development
APP_VERSION=1.0.0
APP_NAME=LifeQuest RPG
```

### 4. Configurar Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Agrega una aplicación iOS y Android
3. Copia las credenciales a tu archivo `.env`
4. Habilita las siguientes servicios:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage

### 5. Instalar Expo CLI (si no está instalado)

```bash
npm install -g expo-cli
```

### 6. Iniciar el Proyecto

```bash
npm start
```

Esto abrirá Expo Dev Tools en tu navegador. Puedes:
- Escanear el código QR con tu dispositivo
- Usar un emulador iOS/Android
- Probar en la web

## 📱 Scripts Disponibles

```bash
# Iniciar el proyecto
npm start

# Android
npm run android

# iOS
npm run ios

# Web
npm run web

# TypeScript
npm run type-check

# Linting
npm run lint
```

## 🗂️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── common/         # Componentes comunes
│   ├── avatar/         # Componentes del avatar
│   ├── habits/         # Componentes de hábitos
│   ├── store/          # Componentes de tienda
│   └── progress/       # Componentes de progreso
├── screens/            # Pantallas de la aplicación
│   ├── auth/           # Pantallas de autenticación
│   ├── main/           # Pantallas principales
│   └── habit/          # Pantallas de hábitos
├── navigation/         # Configuración de navegación
├── store/              # Redux store y slices
│   ├── slices/         # Reducers de Redux
│   └── services/       # Servicios de API
├── services/           # Servicios de la aplicación
├── utils/              # Utilidades y helpers
├── types/              # Definiciones de TypeScript
├── config/             # Configuración de la aplicación
└── data/               # Datos estáticos
```

## 🎯 Fases de Implementación

### ✅ Fase 1: Setup Inicial (COMPLETADA)
- [x] Estructura base del proyecto
- [x] Configuración de Redux Toolkit
- [x] Setup de Firebase
- [x] Navegación básica
- [x] Autenticación inicial

### 🚧 Fase 2: Sistema de Usuario
- [ ] Registro y login completos
- [ ] Gestión de perfil
- [ ] Persistencia de sesión

### 🚧 Fase 3: Sistema de Avatar
- [ ] Visualización del avatar
- [ ] Sistema de estadísticas
- [ ] Animaciones básicas

### 🚧 Fase 4: Sistema de Hábitos
- [ ] CRUD de hábitos
- [ ] Verificación básica
- [ ] Sistema de streaks

### 🚧 Fase 5: Economía y Progreso
- [ ] Sistema de monedas
- [ ] Niveles y XP
- [ ] Tienda básica

## 🔧 Configuración de Firebase

### Autenticación
Habilita los siguientes métodos de autenticación:
- Email/Password
- (Futuro: Google, Apple)

### Firestore Database
Crea las siguientes colecciones con estas reglas de seguridad:

```javascript
rules_version = '2.0';
service cloud.firestore {
  match /databases/{database}/documents {
    // Usuarios solo pueden acceder a sus propios datos
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /avatar_states/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /habits/{habitId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /habit_completions/{completionId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## 🎨 Personalización

### Temas
El proyecto usa un sistema de temas centralizado en `src/config/theme.ts`. Puedes personalizar:
- Colores
- Tipografía
- Espaciados
- Sombras
- Animaciones

### Idiomas
El proyecto está preparado para internacionalización con soporte para:
- Español (principal)
- Inglés
- (Fácil agregar más idiomas)

## 📱 Permisos de Plataforma

### iOS (Info.plist)
- Cámara: `NSCameraUsageDescription`
- Galería: `NSPhotoLibraryUsageDescription`
- Salud: `NSHealthShareUsageDescription`
- Notificaciones: Push notifications

### Android (AndroidManifest.xml)
- Cámara: `CAMERA`
- Almacenamiento: `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`
- Actividad: `ACTIVITY_RECOGNITION`
- Ubicación: `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`

## 🔍 Debugging

### Herramientas de Desarrollo
- React Native Debugger
- Flipper
- Expo Dev Tools

### Logs
Los logs están configurados para mostrar:
- Errores de autenticación
- Problemas de conexión con Firebase
- Validaciones fallidas
- Eventos de navegación

## 🚀 Despliegue

### Desarrollo
```bash
npm start
```

### Testing
```bash
npm test
```

### Producción
```bash
expo build:android
expo build:ios
```

## 📊 Analytics y Monitoreo

### Firebase Analytics
- Eventos de usuario
- Comportamiento de hábitos
- Progreso en el juego
- Compras en la tienda

### Crashlytics
- Reportes de errores
- Seguimiento de crashs
- Performance monitoring

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Equipo

- **Game Director**: Diseño y mecánicas del juego
- **Frontend Architect**: Arquitectura y desarrollo
- **UI/UX Designer**: Diseño de interfaz y experiencia

## 📞 Soporte

Para soporte, por favor contacta al equipo de desarrollo o crea un issue en el repositorio.

---

**¡Comienza tu aventura épica con LifeQuest RPG! 🎮✨**