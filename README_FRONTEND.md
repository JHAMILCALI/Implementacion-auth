# 🔐 Frontend - Autenticación con Passkeys (WebAuthn)

## 📋 Descripción del Proyecto

Frontend desarrollado con **React + TypeScript + Vite** que implementa autenticación sin contraseña utilizando **WebAuthn** (Passkeys). Se conecta con un backend NestJS para gestionar usuarios y credenciales.

## 🎯 Características Principales

- ✅ **Autenticación sin contraseña** usando biometría (huella, Face ID, Windows Hello)
- ✅ **Registro de usuarios** con passkeys
- ✅ **Login seguro** sin necesidad de recordar contraseñas
- ✅ **Interfaz moderna** con tabs para Login/Registro
- ✅ **Validación de formularios** en tiempo real
- ✅ **Manejo de estados** (loading, error, success)
- ✅ **Logs detallados** para debugging
- ✅ **Persistencia de sesión** con localStorage
- ✅ **TypeScript** para type safety completo

---

## 📦 Dependencias Instaladas

### Dependencias de Producción

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "@passwordless-id/webauthn": "^latest"
}
```

- **react**: Biblioteca principal para construir la interfaz de usuario
- **react-dom**: Renderizado de componentes React en el DOM
- **@passwordless-id/webauthn**: Librería cliente/servidor para WebAuthn (Passkeys)

### Dependencias de Desarrollo

```json
{
  "@types/react": "^19.2.5",
  "@types/react-dom": "^19.2.3",
  "@types/node": "^24.10.1",
  "@vitejs/plugin-react": "^5.1.1",
  "typescript": "~5.9.3",
  "typescript-eslint": "^8.46.4",
  "vite": "^7.2.4",
  "eslint": "^9.39.1"
}
```

### Comando de Instalación

```bash
# Instalar la única dependencia adicional
npm install @passwordless-id/webauthn
```

---

## 📁 Estructura de Carpetas Creada

```
prueba-auth/
├── .env                              # ✨ Variables de entorno
├── package.json                      # Dependencias del proyecto
├── tsconfig.json                     # Configuración TypeScript
├── vite.config.ts                    # Configuración Vite
├── index.html                        # HTML principal
├── public/                           # Archivos estáticos
└── src/
    ├── main.tsx                      # Punto de entrada
    ├── App.tsx                       # ✨ Componente principal actualizado
    ├── App.css                       # ✨ Estilos principales actualizados
    ├── index.css                     # Estilos globales
    │
    ├── types/                        # ✨ NUEVA CARPETA
    │   └── auth.types.ts             # ✨ Tipos TypeScript para autenticación
    │
    ├── services/                     # ✨ NUEVA CARPETA
    │   └── webauthn.service.ts       # ✨ Servicio para consumir API backend
    │
    ├── hooks/                        # ✨ NUEVA CARPETA
    │   └── useWebAuthn.ts            # ✨ Hook personalizado para manejo de estado
    │
    └── components/                   # ✨ NUEVA CARPETA
        └── auth/                     # ✨ NUEVA SUBCARPETA
            ├── RegisterForm.tsx      # ✨ Componente de registro
            └── LoginForm.tsx         # ✨ Componente de login
```

### Leyenda
- ✨ = Archivos/carpetas NUEVOS creados para este proyecto
- 📝 = Archivos MODIFICADOS del template original

---

## ⚙️ Configuración

### 1. Variables de Entorno (`.env`)

```env
VITE_API_URL=http://localhost:3000
```

**Explicación:**
- `VITE_API_URL`: URL base del backend NestJS
- El prefijo `VITE_` es obligatorio para que Vite exponga la variable

**Acceso en el código:**
```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
```

### 2. Configuración TypeScript

El proyecto usa TypeScript con configuración estricta incluida en `tsconfig.json`.

---

## 🗂️ Archivos Detallados

### 📄 `src/types/auth.types.ts`

Define los tipos TypeScript para la autenticación.

```typescript
export interface User {
  id: string;                  // ID único del usuario
  username: string;            // Nombre de usuario
  email?: string;              // Email opcional
  createdAt?: Date;            // Fecha de creación
}

export interface AuthResponse {
  success: boolean;            // Indica si la operación fue exitosa
  user?: User;                 // Datos del usuario (si success=true)
  token?: string;              // JWT token para sesiones
  message?: string;            // Mensaje de error/éxito
}

export interface ChallengeResponse {
  challenge: string;           // Challenge generado por el servidor
  sessionId: string;           // ID de sesión temporal
}
```

**Uso:** Estos tipos se importan en servicios, hooks y componentes para type safety.

---

### 📄 `src/services/webauthn.service.ts`

Servicio que maneja toda la comunicación con el backend.

#### Métodos Principales:

##### 1. `getChallenge()`
Obtiene un challenge del servidor para operaciones WebAuthn.

```typescript
static async getChallenge(): Promise<ChallengeResponse>
```

**Request:**
- **Método:** GET
- **Endpoint:** `/api/auth/challenge`
- **Headers:** `Content-Type: application/json`

**Response:**
```json
{
  "challenge": "random-base64-string",
  "sessionId": "session-id"
}
```

---

##### 2. `register(username, email?)`
Registra un nuevo usuario con passkey.

```typescript
static async register(username: string, email?: string): Promise<AuthResponse>
```

**Flujo:**
1. Obtiene un challenge del servidor
2. Llama a `client.register()` de WebAuthn para crear la credencial
3. Envía los datos al backend

**Request al Backend:**
- **Método:** POST
- **Endpoint:** `/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "username": "usuario123",
  "email": "usuario@example.com",
  "registration": {
    // Objeto completo de WebAuthn
  },
  "challenge": "challenge-string"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_123",
    "username": "usuario123",
    "email": "usuario@example.com"
  },
  "token": "jwt-token-string",
  "message": "Usuario registrado exitosamente"
}
```

---

##### 3. `login()`
Autentica a un usuario con su passkey.

```typescript
static async login(): Promise<AuthResponse>
```

**Flujo:**
1. Obtiene un challenge del servidor
2. Llama a `client.authenticate()` para obtener la credencial del usuario
3. Normaliza el `credentialId` (puede venir como `id` o `credentialId`)
4. Envía los datos al backend

**Request al Backend:**
- **Método:** POST
- **Endpoint:** `/api/auth/login`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "authentication": {
    "credentialId": "credential-id-string",
    // ... otros campos de autenticación
  },
  "challenge": "challenge-string"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_123",
    "username": "usuario123"
  },
  "token": "jwt-token-string",
  "message": "Login exitoso"
}
```

---

##### 4. Métodos Auxiliares

```typescript
// Cierra la sesión
static logout(): void

// Obtiene el token guardado
static getToken(): string | null

// Verifica si hay sesión activa
static isAuthenticated(): boolean
```

---

### 📄 `src/hooks/useWebAuthn.ts`

Hook personalizado de React que maneja el estado de autenticación.

#### Estados Internos:

```typescript
const [user, setUser] = useState<User | null>(null);      // Usuario actual
const [loading, setLoading] = useState(false);            // Estado de carga
const [error, setError] = useState<string | null>(null);  // Mensaje de error
```

#### Métodos Expuestos:

```typescript
{
  user,                    // Usuario autenticado (null si no hay sesión)
  loading,                 // true durante operaciones async
  error,                   // Mensaje de error (null si no hay error)
  register,                // Función para registrar usuario
  login,                   // Función para hacer login
  logout,                  // Función para cerrar sesión
  isAuthenticated         // Boolean, true si hay sesión activa
}
```

#### Uso en Componentes:

```typescript
const { user, loading, error, register, login, logout } = useWebAuthn();

// Registrar usuario
await register('miusuario', 'email@example.com');

// Login
await login();

// Logout
logout();
```

---

### 📄 `src/components/auth/RegisterForm.tsx`

Componente de formulario para registro de usuarios.

#### Estados:
- `username`: Nombre de usuario
- `email`: Email (opcional)

#### Funcionalidad:
1. Valida que el username no esté vacío
2. Llama a `register()` del hook
3. Muestra mensajes de éxito/error
4. Limpia el formulario después del registro exitoso

#### Props: Ninguna (usa el hook `useWebAuthn`)

---

### 📄 `src/components/auth/LoginForm.tsx`

Componente de botón para iniciar sesión.

#### Funcionalidad:
1. Llama a `login()` del hook al hacer submit
2. WebAuthn solicita la autenticación biométrica
3. Muestra mensajes de éxito/error

#### Props: Ninguna (usa el hook `useWebAuthn`)

---

### 📄 `src/App.tsx`

Componente principal de la aplicación.

#### Estados:
- `activeTab`: 'login' | 'register' - Controla qué tab está activo

#### Estructura:
```tsx
<App>
  {user ? (
    // Vista de usuario autenticado
    <UserInfo user={user} onLogout={logout} />
  ) : (
    // Vista de autenticación
    <Tabs>
      <LoginForm />
      <RegisterForm />
    </Tabs>
  )}
</App>
```

---

## 🔌 Consumo del Backend

### Endpoints Utilizados

| Método | Endpoint | Descripción | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/api/auth/challenge` | Obtener challenge | - | `{challenge, sessionId}` |
| POST | `/api/auth/register` | Registrar usuario | `{username, email?, registration, challenge}` | `{success, user, token}` |
| POST | `/api/auth/login` | Iniciar sesión | `{authentication, challenge}` | `{success, user, token}` |

### Headers en Todas las Requests

```typescript
{
  'Content-Type': 'application/json'
}
```

### Configuración de CORS

El backend debe permitir:
- **Origin:** `http://localhost:5173`
- **Methods:** GET, POST
- **Headers:** Content-Type, Authorization

---

## 🚀 Flujo Completo de Autenticación

### 📝 Registro de Usuario

```
Usuario → Frontend → Backend → WebAuthn → Backend → Frontend → Usuario
   |          |         |          |          |         |         |
   1. Clic    2. GET    3. Gen.    4. Crear   5. Save   6. JWT    7. Sesión
   Registrar  challenge challenge  credencial usuario   token     activa
```

**Pasos Detallados:**

1. Usuario llena el formulario y hace clic en "Registrarse"
2. Frontend solicita challenge: `GET /api/auth/challenge`
3. Backend genera y devuelve un challenge único
4. Frontend llama a `client.register()` con el challenge
5. Navegador solicita autenticación biométrica al usuario
6. Usuario autentica con huella/Face ID/PIN
7. WebAuthn crea el par de claves (privada en dispositivo, pública se envía)
8. Frontend envía `POST /api/auth/register` con:
   - username
   - email
   - registration (datos WebAuthn con clave pública)
   - challenge
9. Backend valida el challenge y las credenciales
10. Backend guarda el usuario en `data/users.json`
11. Backend genera un JWT token
12. Backend responde con `{success: true, user, token}`
13. Frontend guarda el token en localStorage
14. Frontend actualiza el estado (usuario autenticado)

---

### 🔑 Login de Usuario

```
Usuario → Frontend → Backend → WebAuthn → Backend → Frontend → Usuario
   |          |         |          |          |         |         |
   1. Clic    2. GET    3. Gen.    4. Obtener 5. Verify 6. JWT    7. Sesión
   Login      challenge challenge  credencial usuario   token     activa
```

**Pasos Detallados:**

1. Usuario hace clic en "Iniciar Sesión"
2. Frontend solicita challenge: `GET /api/auth/challenge`
3. Backend genera y devuelve un challenge único
4. Frontend llama a `client.authenticate()` con el challenge
5. Navegador solicita autenticación biométrica al usuario
6. Usuario autentica con huella/Face ID/PIN
7. WebAuthn firma el challenge con la clave privada del dispositivo
8. Frontend extrae el `credentialId` del resultado
9. Frontend envía `POST /api/auth/login` con:
   - authentication (datos firmados)
   - challenge
10. Backend busca el usuario por `credentialId` en `data/users.json`
11. Backend verifica la firma con la clave pública guardada
12. Backend valida el counter (anti-replay)
13. Backend actualiza lastLogin y counter
14. Backend genera un JWT token
15. Backend responde con `{success: true, user, token}`
16. Frontend guarda el token en localStorage
17. Frontend actualiza el estado (usuario autenticado)

---

## 🎨 Estilos y Diseño

### Paleta de Colores

```css
--primary: #646cff        /* Azul principal */
--primary-hover: #535bf2  /* Azul hover */
--secondary: #61dafb      /* Cyan secundario */
--bg-dark: rgba(255, 255, 255, 0.05)
--border: rgba(255, 255, 255, 0.1)
--error: #ff6b6b          /* Rojo para errores */
--success: #646cff        /* Azul para éxito */
```

### Componentes Estilizados

- `.auth-container`: Contenedor principal con glassmorphism
- `.tabs`: Sistema de tabs estilo material
- `.form-group`: Grupos de inputs con labels
- `.btn-primary`: Botón principal con gradiente
- `.btn-secondary`: Botón secundario
- `.error-message`: Mensajes de error con fondo rojo
- `.info-box`: Cajas de información con fondo azul
- `.user-info`: Panel de información de usuario

---

## 🔒 Seguridad

### Características de Seguridad Implementadas

1. **Claves Privadas Nunca Salen del Dispositivo**
   - WebAuthn mantiene la clave privada en el dispositivo
   - Solo la clave pública se envía al servidor

2. **Challenge Único por Operación**
   - Cada registro/login usa un challenge único
   - Previene ataques de replay

3. **Origin Validation**
   - El backend valida que las requests vengan del origin correcto
   - Previene phishing

4. **Counter Anti-Replay**
   - Cada autenticación incrementa un counter
   - El backend verifica que el counter siempre aumente

5. **JWT Tokens**
   - Sesiones gestionadas con JWT
   - Tokens almacenados en localStorage

6. **HTTPS Requerido en Producción**
   - WebAuthn requiere HTTPS (excepto localhost)

---

## 🧪 Testing y Debugging

### Logs en Consola del Navegador

El código incluye logs detallados para debugging:

#### Durante el Registro:
```
🚀 Iniciando proceso de registro...
👤 Usuario: miusuario
📧 Email: email@example.com
📡 Obteniendo challenge del servidor...
✅ Challenge recibido: {...}
✅ Challenge válido recibido
🔐 Creando credencial WebAuthn...
✅ Credencial creada exitosamente
📊 Registration completo (JSON): {...}
📦 Body de la request (JSON): {...}
📡 Response status: 201
📥 Response data: {...}
✅ Token guardado en localStorage
🎉 Registro exitoso!
```

#### Durante el Login:
```
🚀 Iniciando proceso de login...
📡 Obteniendo challenge del servidor...
✅ Challenge válido recibido
🔐 Solicitando autenticación al usuario...
✅ Autenticación completada por el usuario
📊 Objeto authentication completo: {...}
🔑 credentialId: ABC123...
✅ Credential ID normalizado: ABC123...
📤 Enviando autenticación al backend...
📦 Body completo a enviar: {...}
📡 Response status: 200
📥 Response data: {...}
✅ Token guardado en localStorage
🎉 Login exitoso!
```

### Verificar Comunicación con el Backend

```bash
# Verificar que el backend responda
curl http://localhost:3000/api/auth/challenge

# Debe devolver:
# {"challenge":"...","sessionId":"..."}
```

### Verificar localStorage

En la consola del navegador:
```javascript
// Ver el token guardado
localStorage.getItem('authToken')

// Limpiar sesión
localStorage.removeItem('authToken')
```

---

## 🐛 Problemas Comunes y Soluciones

### 1. "WebAuthn no está disponible en este navegador"

**Causa:** Navegador no compatible o sin HTTPS
**Solución:**
- Usar navegador moderno (Chrome, Edge, Safari, Firefox)
- En producción, usar HTTPS
- En desarrollo, usar `localhost` (NO `127.0.0.1`)

### 2. "Error al obtener el challenge"

**Causa:** Backend no está corriendo
**Solución:**
```bash
# Verificar que el backend esté corriendo
cd backend
npm run start:dev
```

### 3. "Credencial no encontrada"

**Causa:** El usuario/credencial no existe en la persistencia
**Solución:**
- Registrarse primero
- Verificar que el archivo `backend/data/users.json` exista
- No reiniciar el backend después de registrarse (tiene persistencia)

### 4. "CORS Error"

**Causa:** Backend no permite el origin del frontend
**Solución:**
- Verificar configuración CORS en el backend
- Debe permitir: `http://localhost:5173`

### 5. "Cannot read properties of undefined"

**Causa:** Estructura de datos incorrecta
**Solución:**
- Ver los logs detallados en consola
- Verificar que el objeto enviado tenga la estructura esperada
- El código ya normaliza `id` → `credentialId`

---

## 📱 Compatibilidad

### Navegadores Compatibles

| Navegador | Versión Mínima | Soporte |
|-----------|----------------|---------|
| Chrome | 67+ | ✅ Completo |
| Edge | 79+ | ✅ Completo |
| Safari | 14+ | ✅ Completo |
| Firefox | 60+ | ✅ Completo |
| Opera | 54+ | ✅ Completo |

### Dispositivos

- ✅ Windows (Windows Hello)
- ✅ macOS (Touch ID)
- ✅ iOS (Face ID / Touch ID)
- ✅ Android (Biometría)
- ✅ Llaves de seguridad USB (YubiKey, etc.)

---

## 🚀 Comandos Principales

### Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
# Abre: http://localhost:5173

# Build para producción
npm run build

# Preview del build
npm run preview

# Lint del código
npm run lint
```

---

## 📊 Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | 19.2.0 | Framework UI |
| TypeScript | 5.9.3 | Tipado estático |
| Vite | 7.2.4 | Build tool |
| WebAuthn | Latest | Autenticación sin contraseña |
| @passwordless-id/webauthn | Latest | Librería WebAuthn |

---

## 📖 Recursos y Referencias

### Documentación Oficial

- [WebAuthn Spec (W3C)](https://w3c.github.io/webauthn/)
- [@passwordless-id/webauthn](https://github.com/passwordless-id/webauthn)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

### Conceptos Clave

- **Passkey**: Credencial criptográfica almacenada en el dispositivo
- **Challenge**: Número aleatorio único para cada operación
- **Credential ID**: Identificador único de la credencial
- **Public Key**: Clave pública guardada en el servidor
- **Private Key**: Clave privada que NUNCA sale del dispositivo
- **Counter**: Número que incrementa en cada uso (anti-replay)

---

## 🎯 Próximos Pasos Sugeridos

### Mejoras Funcionales

- [ ] Agregar manejo de múltiples credenciales por usuario
- [ ] Implementar recuperación de cuenta
- [ ] Agregar perfil de usuario editable
- [ ] Implementar refresh tokens
- [ ] Agregar modo offline

### Mejoras de UI/UX

- [ ] Agregar animaciones con Framer Motion
- [ ] Implementar tema claro/oscuro
- [ ] Agregar internacionalización (i18n)
- [ ] Mejorar responsive design
- [ ] Agregar loading skeletons

### Mejoras de Seguridad

- [ ] Implementar Content Security Policy
- [ ] Agregar rate limiting en frontend
- [ ] Implementar 2FA opcional
- [ ] Agregar detección de dispositivos sospechosos

### Testing

- [ ] Tests unitarios con Vitest
- [ ] Tests de integración
- [ ] Tests E2E con Playwright
- [ ] Tests de accesibilidad

---

## 👥 Autor

Proyecto desarrollado como implementación de autenticación moderna sin contraseñas.

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Última actualización:** 14 de diciembre de 2025

**Estado:** ✅ Funcional y listo para uso en desarrollo
