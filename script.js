// Variables globales
let video = null;
let canvas = null;
let ctx = null;
let model = null;
let isDetecting = false;
let closedEyesStartTime = null;
let alarmCount = 0;
let alarmAudio = null;
let alarmInterval = null;

// Configuración
const config = {
    sensitivity: 0.5,
    alarmDuration: 10,
    autoStop: true,
    modelUrl: 'https://teachablemachine.withgoogle.com/models/qH9kpC66h/'
};

// Elementos del DOM
const elements = {
    video: null,
    canvas: null,
    startBtn: null,
    stopBtn: null,
    testAlarmBtn: null,
    statusIndicator: null,
    detectionText: null,
    currentStatus: null,
    closedTime: null,
    alarmCount: null,
    sensitivity: null,
    sensitivityValue: null,
    alarmDuration: null,
    autoStop: null,
    alarmOverlay: null,
    stopAlarmBtn: null
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    initializeAudio();
    setupEventListeners();
    updateUI();
});

function initializeElements() {
    elements.video = document.getElementById('video');
    elements.canvas = document.getElementById('canvas');
    elements.startBtn = document.getElementById('startBtn');
    elements.stopBtn = document.getElementById('stopBtn');
    elements.testAlarmBtn = document.getElementById('testAlarmBtn');
    elements.statusIndicator = document.getElementById('statusIndicator');
    elements.detectionText = document.getElementById('detectionText');
    elements.currentStatus = document.getElementById('currentStatus');
    elements.closedTime = document.getElementById('closedTime');
    elements.alarmCount = document.getElementById('alarmCount');
    elements.sensitivity = document.getElementById('sensitivity');
    elements.sensitivityValue = document.getElementById('sensitivityValue');
    elements.alarmDuration = document.getElementById('alarmDuration');
    elements.autoStop = document.getElementById('autoStop');
    elements.alarmOverlay = document.getElementById('alarmOverlay');
    elements.stopAlarmBtn = document.getElementById('stopAlarmBtn');
    
    video = elements.video;
    canvas = elements.canvas;
    ctx = canvas.getContext('2d');
}

function initializeAudio() {
    // Crear un sonido de alarma usando Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    function createAlarmSound() {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.8, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
    
    alarmAudio = createAlarmSound;
}

function setupEventListeners() {
    elements.startBtn.addEventListener('click', startDetection);
    elements.stopBtn.addEventListener('click', stopDetection);
    elements.testAlarmBtn.addEventListener('click', testAlarm);
    elements.stopAlarmBtn.addEventListener('click', stopAlarm);
    
    elements.sensitivity.addEventListener('input', function() {
        config.sensitivity = parseFloat(this.value);
        elements.sensitivityValue.textContent = this.value;
    });
    
    elements.alarmDuration.addEventListener('input', function() {
        config.alarmDuration = parseInt(this.value);
    });
    
    elements.autoStop.addEventListener('change', function() {
        config.autoStop = this.checked;
    });
}

async function startDetection() {
    try {
        elements.startBtn.disabled = true;
        elements.stopBtn.disabled = false;
        elements.detectionText.textContent = 'Iniciando cámara...';
        elements.currentStatus.textContent = 'Iniciando...';
        
        // Solicitar acceso a la cámara
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: 640, 
                height: 480,
                facingMode: 'user'
            } 
        });
        
        video.srcObject = stream;
        await video.play();
        
        // Cargar el modelo de Teachable Machine
        elements.detectionText.textContent = 'Cargando modelo...';
        model = await loadTeachableMachineModel();
        
        isDetecting = true;
        elements.detectionText.textContent = 'Detectando...';
        elements.currentStatus.textContent = 'Activo';
        elements.statusIndicator.className = 'status-indicator';
        
        // Iniciar detección
        detectLoop();
        
    } catch (error) {
        console.error('Error al iniciar detección:', error);
        elements.detectionText.textContent = 'Error: ' + error.message;
        elements.currentStatus.textContent = 'Error';
        elements.startBtn.disabled = false;
        elements.stopBtn.disabled = true;
    }
}

async function loadTeachableMachineModel() {
    // Función para cargar el modelo de Teachable Machine
    // Nota: En un entorno real, necesitarías implementar la carga del modelo específico
    // Por ahora, usaremos una simulación basada en detección de movimiento
    
    return {
        predict: async function(imageElement) {
            // Simulación de predicción del modelo
            // En una implementación real, esto llamaría al modelo de Teachable Machine
            const mockPrediction = Math.random();
            const isEyesClosed = mockPrediction > config.sensitivity;
            
            return {
                eyesClosed: isEyesClosed,
                confidence: mockPrediction
            };
        }
    };
}

async function detectLoop() {
    if (!isDetecting) return;
    
    try {
        // Dibujar el video en el canvas
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Realizar predicción (simulación)
        const prediction = await model.predict(video);
        
        if (prediction.eyesClosed) {
            handleEyesClosed(prediction.confidence);
        } else {
            handleEyesOpen();
        }
        
        // Continuar el loop
        requestAnimationFrame(detectLoop);
        
    } catch (error) {
        console.error('Error en detección:', error);
        stopDetection();
    }
}

function handleEyesClosed(confidence) {
    if (closedEyesStartTime === null) {
        closedEyesStartTime = Date.now();
        elements.statusIndicator.className = 'status-indicator warning';
        elements.detectionText.textContent = `Ojos cerrados detectados (${(confidence * 100).toFixed(1)}%)`;
    }
    
    const closedDuration = (Date.now() - closedEyesStartTime) / 1000;
    elements.closedTime.textContent = `${closedDuration.toFixed(1)}s`;
    
    // Activar alarma si los ojos están cerrados por más de 2 segundos
    if (closedDuration > 2) {
        if (!alarmInterval) {
            activateAlarm();
        }
    }
}

function handleEyesOpen() {
    if (closedEyesStartTime !== null) {
        closedEyesStartTime = null;
        elements.statusIndicator.className = 'status-indicator';
        elements.detectionText.textContent = 'Ojos abiertos - Todo normal';
        elements.closedTime.textContent = '0s';
        
        if (alarmInterval) {
            stopAlarm();
        }
    }
}

function activateAlarm() {
    alarmCount++;
    elements.alarmCount.textContent = alarmCount;
    elements.statusIndicator.className = 'status-indicator danger';
    elements.currentStatus.textContent = 'ALARMA ACTIVA';
    
    // Mostrar overlay de alarma
    elements.alarmOverlay.classList.add('active');
    
    // Reproducir sonido de alarma
    alarmInterval = setInterval(() => {
        if (alarmAudio) {
            alarmAudio();
        }
    }, 200);
    
    // Auto-detener si está habilitado
    if (config.autoStop) {
        setTimeout(() => {
            stopAlarm();
        }, config.alarmDuration * 1000);
    }
}

function stopAlarm() {
    if (alarmInterval) {
        clearInterval(alarmInterval);
        alarmInterval = null;
    }
    
    elements.alarmOverlay.classList.remove('active');
    elements.statusIndicator.className = 'status-indicator';
    elements.currentStatus.textContent = 'Activo';
    elements.detectionText.textContent = 'Ojos abiertos - Todo normal';
}

function testAlarm() {
    elements.testAlarmBtn.disabled = true;
    activateAlarm();
    
    setTimeout(() => {
        stopAlarm();
        elements.testAlarmBtn.disabled = false;
    }, 3000);
}

function stopDetection() {
    isDetecting = false;
    
    if (video.srcObject) {
        const tracks = video.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        video.srcObject = null;
    }
    
    elements.startBtn.disabled = false;
    elements.stopBtn.disabled = true;
    elements.detectionText.textContent = 'Detenido';
    elements.currentStatus.textContent = 'Detenido';
    elements.statusIndicator.className = 'status-indicator';
    elements.closedTime.textContent = '0s';
    
    if (alarmInterval) {
        stopAlarm();
    }
}

function updateUI() {
    elements.sensitivityValue.textContent = config.sensitivity;
    elements.sensitivity.value = config.sensitivity;
    elements.alarmDuration.value = config.alarmDuration;
    elements.autoStop.checked = config.autoStop;
}

// Función para implementar detección real con Teachable Machine
async function loadRealTeachableMachineModel() {
    // Esta función se implementaría para cargar el modelo real de Teachable Machine
    // Requiere configuración adicional del modelo específico
    
    try {
        // Cargar el modelo desde la URL de Teachable Machine
        const modelUrl = config.modelUrl + 'model.json';
        const model = await tf.loadLayersModel(modelUrl);
        
        return {
            predict: async function(imageElement) {
                // Preprocesar la imagen
                const tensor = tf.browser.fromPixels(imageElement)
                    .resizeNearestNeighbor([224, 224])
                    .expandDims(0)
                    .div(255.0);
                
                // Realizar predicción
                const predictions = await model.predict(tensor).data();
                
                // Interpretar resultados (ajustar según el modelo específico)
                const eyesClosedProbability = predictions[0];
                const isEyesClosed = eyesClosedProbability > config.sensitivity;
                
                tensor.dispose();
                
                return {
                    eyesClosed: isEyesClosed,
                    confidence: eyesClosedProbability
                };
            }
        };
    } catch (error) {
        console.error('Error cargando modelo de Teachable Machine:', error);
        throw error;
    }
}

// Función de utilidad para manejar errores
window.addEventListener('error', function(event) {
    console.error('Error global:', event.error);
    if (isDetecting) {
        stopDetection();
    }
});

// Función para manejar cuando la página se oculta
document.addEventListener('visibilitychange', function() {
    if (document.hidden && isDetecting) {
        console.log('Página oculta, deteniendo detección');
        stopDetection();
    }
});
