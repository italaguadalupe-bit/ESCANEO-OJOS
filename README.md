# 🚨 Detector de Ojos Cerrados - Sistema de Alarma

Sistema de detección de ojos cerrados con alarma fuerte para prevenir el sueño, desarrollado con HTML, CSS y JavaScript.

## 🎯 Características

- **Detección en tiempo real** de ojos cerrados usando cámara web
- **Alarma fuerte y constante** cuando se detectan ojos cerrados
- **Interfaz moderna y responsive** con indicadores visuales
- **Configuración personalizable** de sensibilidad y duración de alarma
- **Estadísticas en tiempo real** del estado de detección
- **Auto-detener** opcional para la alarma

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Cámara web funcionando
- Conexión a internet (para cargar TensorFlow.js)

### Instrucciones

1. **Abrir la aplicación**
   - Abre el archivo `index.html` en tu navegador web
   - O sirve los archivos desde un servidor web local

2. **Iniciar detección**
   - Haz clic en "Iniciar Detección"
   - Permite el acceso a la cámara cuando se solicite
   - El sistema comenzará a monitorear tus ojos

3. **Configurar parámetros**
   - **Sensibilidad**: Ajusta qué tan sensible es la detección (0.1 = muy sensible, 0.9 = menos sensible)
   - **Duración de alarma**: Tiempo en segundos que durará la alarma (1-60 segundos)
   - **Auto-detener**: Si está marcado, la alarma se detendrá automáticamente

4. **Probar alarma**
   - Usa el botón "Probar Alarma" para verificar que el sonido funciona
   - La alarma se activará durante 3 segundos

## 🔧 Configuración

### Parámetros Ajustables

- **Sensibilidad (0.1 - 0.9)**: Controla qué tan fácil es activar la alarma
  - Valores bajos (0.1-0.3): Más sensible, se activa con parpadeos rápidos
  - Valores medios (0.4-0.6): Equilibrado, se activa con ojos cerrados por 1-2 segundos
  - Valores altos (0.7-0.9): Menos sensible, solo se activa con ojos cerrados por tiempo prolongado

- **Duración de alarma (1-60 segundos)**: Tiempo que durará la alarma
- **Auto-detener**: Si está activado, la alarma se detiene automáticamente después del tiempo configurado

## 🎵 Sistema de Alarma

### Características del Sonido
- **Frecuencia**: 800-1200 Hz (sonido agudo y molesto)
- **Intensidad**: 80% del volumen máximo
- **Patrón**: Repetición cada 200ms para máximo impacto
- **Overlay visual**: Pantalla roja parpadeante con texto de alerta

### Cómo Funciona
1. Se detectan ojos cerrados por más de 2 segundos
2. Se activa la alarma sonora y visual
3. La alarma continúa hasta que:
   - Los ojos se abran
   - Se haga clic en "Detener Alarma"
   - Se alcance el tiempo máximo (si auto-detener está activado)

## 📊 Monitoreo en Tiempo Real

### Indicadores Visuales
- **Verde**: Ojos abiertos, todo normal
- **Naranja**: Ojos cerrados detectados (pre-alarma)
- **Rojo**: Alarma activa

### Estadísticas
- **Estado actual**: Muestra el estado de la detección
- **Tiempo con ojos cerrados**: Duración continua de ojos cerrados
- **Alarmas activadas**: Contador total de alarmas durante la sesión

## 🛠️ Implementación Técnica

### Tecnologías Utilizadas
- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript ES6+**: Lógica de detección y alarma
- **WebRTC**: Acceso a la cámara web
- **Web Audio API**: Generación de sonidos de alarma
- **TensorFlow.js**: Framework para machine learning (preparado para modelo real)

### Arquitectura
- **Modular**: Código organizado en funciones específicas
- **Event-driven**: Manejo de eventos del usuario
- **Asíncrono**: Operaciones no bloqueantes
- **Responsive**: Adaptable a diferentes tamaños de pantalla

## 🔄 Integración con Teachable Machine

El sistema está preparado para integrarse con el modelo de Teachable Machine. Para usar tu modelo específico:

1. Reemplaza la URL del modelo en la variable `config.modelUrl`
2. Ajusta la función `loadRealTeachableMachineModel()` según las clases de tu modelo
3. Modifica la interpretación de resultados en `model.predict()`

### Ejemplo de Modelo Real
```javascript
// En script.js, línea ~150
const config = {
    modelUrl: 'https://teachablemachine.withgoogle.com/models/TU_MODELO_AQUI/'
};
```

## 🚨 Consideraciones de Seguridad

- **Permisos de cámara**: El navegador solicitará acceso a la cámara
- **Datos locales**: No se envían datos a servidores externos
- **Privacidad**: Todo el procesamiento se hace localmente en el navegador

## 🐛 Solución de Problemas

### Problemas Comunes

1. **"Error al iniciar detección"**
   - Verifica que la cámara esté conectada y funcionando
   - Asegúrate de permitir el acceso a la cámara en el navegador

2. **"No se escucha la alarma"**
   - Verifica que el volumen del navegador esté activado
   - Prueba con el botón "Probar Alarma"

3. **"La detección no funciona correctamente"**
   - Ajusta la sensibilidad en la configuración
   - Asegúrate de tener buena iluminación
   - Mantén la cara centrada en la cámara

### Requisitos del Navegador
- **Chrome 60+**: Recomendado para mejor rendimiento
- **Firefox 55+**: Compatible
- **Safari 11+**: Compatible con limitaciones menores
- **Edge 79+**: Compatible

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**⚠️ Advertencia**: Este sistema es para uso preventivo y educativo. No debe reemplazar el descanso adecuado y el manejo responsable de la fatiga.
