import { AppLanguage } from "../types";

export const translations: Record<AppLanguage, Record<string, string>> = {
  en: {
    dashboard: "Dashboard",
    monitoring: "Monitoring",
    irrigation: "Irrigation",
    scan: "Scan",
    alerts: "Alerts",
    history: "History",
    settings: "Settings",
    scenarios: "Scenarios",
    device: "Device",
    maintenance: "Maintenance",
    report: "Report",
    assistant: "AI Assistant",
    adminProfile: "Admin Profile",
    language: "Language",
    english: "English",
    spanish: "Spanish",
    applyScenario: "Apply scenario",
    activeScenario: "Active scenario",
    controller: "Controller",
    controllerDetails: "Controller Details",
    testConnection: "Test connection",
    connected: "Connected",
    offline: "Offline",
    checklist: "Checklist",
    completed: "Completed",
    pending: "Pending",
    story: "Pitch Story",
    problem: "Problem",
    action: "Action",
    result: "Result",
    active: "active",
    activeCropProfile: "Active crop profile",
    activeDemoScenario: "Active demo scenario",
    actionNeeded: "Action needed",
    aiPlantScan: "AI Plant Scan",
    analyzePlant: "Analyze Plant",
    automaticMode: "Automatic mode",
    careNote: "Care note",
    cropProfile: "Crop Profile",
    currentAiStatus: "Current AI status",
    currentPumpStatus: "Current pump status",
    demoIssue: "Demo issue",
    demoLibrary: "Demo Library",
    diagnosis: "Diagnosis",
    evidence: "Evidence",
    gallery: "Gallery",
    camera: "Camera",
    health: "Plant Health",
    ideal: "Ideal",
    live: "Live",
    paused: "Paused",
    pitchDemoMode: "Pitch demo mode",
    pitchMode: "Pitch Mode",
    plantPreview: "Plant image preview",
    preferences: "Preferences",
    schedule: "Schedule",
    sensorDetail: "Sensor Detail",
    smartRecommendations: "Smart Recommendations",
    stable: "Stable",
    stabilize: "Stabilize",
    simulate: "Simulate",
    suggestedAction: "Suggested action",
    systemOverview: "System Overview",
    topRecommendations: "Top Recommendations",
    trends: "Trends",
    waterSaved: "Water saved",
    efficiency: "Efficiency",
    ecoScore: "Eco score"
  },
  es: {
    dashboard: "Panel",
    monitoring: "Monitoreo",
    irrigation: "Riego",
    scan: "Escaneo",
    alerts: "Alertas",
    history: "Historial",
    settings: "Ajustes",
    scenarios: "Escenarios",
    device: "Dispositivo",
    maintenance: "Mantenimiento",
    report: "Reporte",
    assistant: "Asistente IA",
    adminProfile: "Perfil admin",
    language: "Idioma",
    english: "Ingles",
    spanish: "Espanol",
    applyScenario: "Aplicar escenario",
    activeScenario: "Escenario activo",
    controller: "Controlador",
    controllerDetails: "Detalles del controlador",
    testConnection: "Probar conexion",
    connected: "Conectado",
    offline: "Sin conexion",
    checklist: "Lista de mantenimiento",
    completed: "Completado",
    pending: "Pendiente",
    story: "Historia para pitch",
    problem: "Problema",
    action: "Accion",
    result: "Resultado",
    active: "activas",
    activeCropProfile: "Perfil de cultivo activo",
    activeDemoScenario: "Escenario demo activo",
    actionNeeded: "Accion requerida",
    aiPlantScan: "Escaneo IA de planta",
    analyzePlant: "Analizar planta",
    automaticMode: "Modo automatico",
    careNote: "Nota de cuidado",
    cropProfile: "Perfil de cultivo",
    currentAiStatus: "Estado actual IA",
    currentPumpStatus: "Estado actual de bomba",
    demoIssue: "Falla demo",
    demoLibrary: "Biblioteca demo",
    diagnosis: "Diagnostico",
    evidence: "Evidencia",
    gallery: "Galeria",
    camera: "Camara",
    health: "Salud de planta",
    ideal: "Ideal",
    live: "En vivo",
    paused: "Pausado",
    pitchDemoMode: "Modo demo pitch",
    pitchMode: "Modo Pitch",
    plantPreview: "Vista previa de planta",
    preferences: "Preferencias",
    schedule: "Horario",
    sensorDetail: "Detalle de sensores",
    smartRecommendations: "Recomendaciones inteligentes",
    stable: "Estable",
    stabilize: "Estabilizar",
    simulate: "Simular",
    suggestedAction: "Accion sugerida",
    systemOverview: "Resumen del sistema",
    topRecommendations: "Recomendaciones principales",
    trends: "Tendencias",
    waterSaved: "Agua ahorrada",
    efficiency: "Eficiencia",
    ecoScore: "Puntaje eco"
  }
};

export function t(language: AppLanguage, key: string) {
  return translations[language][key] ?? translations.en[key] ?? key;
}

const textTranslations: Record<string, string> = {
  "Hi": "Hola",
  "Admin": "Admin",
  "view": "vista",
  "Action needed": "Accion requerida",
  "is outside the ideal range. Review recommendations before the next cycle.": "esta fuera del rango ideal. Revisa las recomendaciones antes del siguiente ciclo.",
  "Harvest in": "Cosecha en",
  "days": "dias",
  "A simulated issue is active for the live presentation.": "Hay una falla simulada activa para la presentacion en vivo.",
  "The system is currently stabilized for normal operation.": "El sistema esta estabilizado para operacion normal.",
  "Water stress detected": "Estres hidrico detectado",
  "Needs attention": "Requiere atencion",
  "Healthy": "Saludable",
  "Leaves show mild droop. Confirm reservoir level and run a short irrigation cycle.": "Las hojas muestran ligera caida. Confirma el nivel del deposito y ejecuta un ciclo corto de riego.",
  "Plant color and leaf structure look stable. Continue the current schedule.": "El color y estructura de la planta se ven estables. Continua con el horario actual.",
  "Leaf color and posture look strong. Keep the current nutrient mix and irrigation timing.": "El color y postura de la hoja se ven fuertes. Mantén la mezcla nutritiva y el horario de riego.",
  "Run a short irrigation cycle, verify reservoir level, and inspect roots for oxygenation.": "Ejecuta un ciclo corto de riego, verifica el deposito e inspecciona oxigenacion de raices.",
  "Check pH and EC, remove damaged leaves, and repeat the scan after adjusting the nutrient solution.": "Revisa pH y EC, retira hojas danadas y repite el escaneo despues de ajustar nutrientes.",
  "Real-time Monitoring": "Monitoreo en tiempo real",
  "Mock telemetry simulates readings from an ESP32 or Raspberry Pi controller.": "La telemetria mock simula lecturas de un controlador ESP32 o Raspberry Pi.",
  "Live simulator running": "Simulador en vivo activo",
  "Live simulator paused": "Simulador en vivo pausado",
  "Active crop": "Cultivo activo",
  "pH target": "pH objetivo",
  "Updated": "Actualizado",
  "now": "ahora",
  "Air temperature": "Temperatura del aire",
  "Water level": "Nivel de agua",
  "pH stability": "Estabilidad de pH",
  "Normal target: pH 5.5 to 6.5. Warning begins outside this range.": "Objetivo normal: pH 5.5 a 6.5. La advertencia inicia fuera de este rango.",
  "Irrigation Control": "Control de riego",
  "Operate the demo pump safely while keeping the automatic schedule visible.": "Opera la bomba demo de forma segura manteniendo visible el horario automatico.",
  "Controller follows schedule": "El controlador sigue el horario",
  "Manual control enabled": "Control manual activado",
  "Pump on": "Bomba encendida",
  "Standby": "En espera",
  "Turn pump off": "Apagar bomba",
  "Turn pump on": "Encender bomba",
  "Start cycle": "Iniciar ciclo",
  "Automatic schedule is active and pump is on standby.": "El horario automatico esta activo y la bomba esta en espera.",
  "Irrigation cycle running...": "Ciclo de riego en ejecucion...",
  "Mock controller": "Controlador mock",
  "Enabled": "Activo",
  "Paused": "Pausado",
  "AI Plant Scan": "Escaneo IA de planta",
  "Simulated computer vision helps students connect plant symptoms with environmental data.": "La vision computacional simulada ayuda a conectar sintomas de plantas con datos ambientales.",
  "Choose or capture a plant photo to run the mock AI analysis.": "Elige o captura una foto de planta para ejecutar el analisis IA mock.",
  "Gallery permission is required to choose a plant image.": "Se requiere permiso de galeria para elegir una imagen.",
  "Camera permission is required to take a plant photo.": "Se requiere permiso de camara para tomar una foto.",
  "Image ready. Run analysis when the leaf area is clearly visible.": "Imagen lista. Ejecuta el analisis cuando el area de hojas sea clara.",
  "Photo captured. Run analysis to receive a recommendation.": "Foto capturada. Ejecuta el analisis para recibir una recomendacion.",
  "Select or capture a plant image first.": "Selecciona o captura una imagen primero.",
  "confidence": "confianza",
  "Alerts & Recommendations": "Alertas y recomendaciones",
  "Prioritized actions help students respond before crops are affected.": "Las acciones priorizadas ayudan a responder antes de que los cultivos se afecten.",
  "Trend Summary": "Resumen de tendencias",
  "Irrigation Events": "Eventos de riego",
  "Plant Scan Results": "Resultados de escaneo",
  "Review irrigation activity, scan outcomes, and short-term trends for class reports.": "Revisa actividad de riego, resultados de scans y tendencias para reportes de clase.",
  "Reservoir level": "Nivel del deposito",
  "Water level dropped 44% today, which explains the current critical alert.": "El nivel de agua bajo 44% hoy, lo que explica la alerta critica actual.",
  "Completed": "Completado",
  "Skipped": "Omitido",
  "Manual cycle": "Ciclo manual",
  "Automatic cycle": "Ciclo automatico",
  "Pump toggle": "Cambio de bomba",
  "delivered": "entregados",
  "Scenarios": "Escenarios",
  "Control the story during a live pitch without waiting for real hardware failures.": "Controla la historia durante el pitch sin esperar fallas reales de hardware.",
  "Device": "Dispositivo",
  "Prepared connection layer for ESP32 or Raspberry Pi sensor controllers.": "Capa de conexion preparada para controladores ESP32 o Raspberry Pi.",
  "Controller Details": "Detalles del controlador",
  "API host": "Host API",
  "Last heartbeat": "Ultima senal",
  "Signal strength": "Intensidad de senal",
  "Sensor endpoint": "Endpoint de sensores",
  "Pump endpoint": "Endpoint de bomba",
  "Maintenance": "Mantenimiento",
  "A classroom-ready checklist for keeping the hydroponic system reliable.": "Lista de mantenimiento escolar para mantener confiable el sistema hidroponico.",
  "A concise summary for teachers, judges, and project presentations.": "Resumen conciso para docentes, jurado y presentaciones.",
  "HydroSense IA readiness": "Preparacion HydroSense IA",
  "Top Recommendations": "Recomendaciones principales",
  "Latest AI diagnosis": "Ultimo diagnostico IA",
  "Latest irrigation": "Ultimo riego",
  "Controller status": "Estado del controlador",
  "Crop target pH": "pH objetivo del cultivo",
  "Water used": "Agua usada",
  "Crop": "Cultivo",
  "Last scan": "Ultimo scan",
  "Settings": "Ajustes",
  "Configure the demo experience and view integration notes.": "Configura la experiencia demo y revisa notas de integracion.",
  "Notifications": "Notificaciones",
  "Receive alerts for pH, water level, and plant stress.": "Recibe alertas de pH, nivel de agua y estres vegetal.",
  "Metric units": "Unidades metricas",
  "Use Celsius, liters, and centimeters for class labs.": "Usa Celsius, litros y centimetros en laboratorios.",
  "Live sensor simulation": "Simulacion de sensores en vivo",
  "Animate sensor values every few seconds during demos.": "Anima valores de sensores cada pocos segundos en demos.",
  "System Information": "Informacion del sistema",
  "Sensor refresh": "Actualizacion de sensores",
  "Every 30 seconds in production": "Cada 30 segundos en produccion",
  "AI service": "Servicio IA",
  "Local mock diagnosis engine": "Motor local mock de diagnostico",
  "App version": "Version de app",
  "About HydroSense IA": "Acerca de HydroSense IA",
  "Log out": "Cerrar sesion",
  "More": "Mas",
  "Guided six-step demo for judges and presentations.": "Demo guiada de seis pasos para jurado y presentaciones.",
  "Presentation-ready report and export summary.": "Reporte listo para presentacion y resumen exportable.",
  "Control demo situations for the pitch.": "Controla situaciones demo para el pitch.",
  "Warnings and recommended actions.": "Advertencias y acciones recomendadas.",
  "Irrigation events and plant scan evidence.": "Eventos de riego y evidencia de scans.",
  "Controller connection and mock API status.": "Conexion del controlador y estado de API mock.",
  "Classroom maintenance checklist.": "Lista de mantenimiento para aula.",
  "Select": "Seleccionar",
  "Active": "Activo",
  "Air Temperature": "Temperatura del aire",
  "Humidity": "Humedad",
  "Water Temperature": "Temperatura del agua",
  "Water Level": "Nivel de agua",
  "Pump Status": "Estado de bomba",
  "Controller online": "Controlador en linea",
  "Morning nutrient pulse": "Pulso nutritivo matutino",
  "Midday cooling cycle": "Ciclo de enfriamiento de mediodia",
  "Evening refresh": "Refresco vespertino",
  "Today, 16:05": "Hoy, 16:05",
  "Today, 15:40": "Hoy, 15:40",
  "Today, 15:25": "Hoy, 15:25",
  "Yesterday, 17:20": "Ayer, 17:20",
  "Today, 07:36": "Hoy, 07:36",
  "Yesterday, 18:42": "Ayer, 18:42",
  "Yesterday, 13:00": "Ayer, 13:00",
  "Yesterday, 10:18": "Ayer, 10:18",
  "Today, 15:12": "Hoy, 15:12",
  "Just now": "Ahora",
  "Pending": "Pendiente",
  "No cycle": "Sin ciclo",
  "info": "info",
  "warning": "advertencia",
  "critical": "critica",
  "Low water level": "Bajo nivel de agua",
  "High temperature": "Alta temperatura",
  "pH out of range": "pH fuera de rango",
  "Plant stress detected": "Estres de planta detectado",
  "Reservoir is below the safe operating level.": "El deposito esta por debajo del nivel seguro de operacion.",
  "Air temperature is slightly above the ideal crop range.": "La temperatura del aire esta ligeramente arriba del rango ideal.",
  "Nutrient solution pH is trending alkaline.": "El pH de la solucion nutritiva tiende a alcalino.",
  "Leaf posture suggests early water stress.": "La postura de hojas sugiere estres hidrico temprano.",
  "Refill the nutrient reservoir before the next irrigation cycle.": "Rellena el deposito nutritivo antes del siguiente ciclo.",
  "Increase ventilation or move the system away from direct sun.": "Aumenta ventilacion o aleja el sistema del sol directo.",
  "Add pH down solution gradually and retest after 15 minutes.": "Agrega reductor de pH gradualmente y mide de nuevo en 15 minutos.",
  "Review irrigation timing and check root oxygenation.": "Revisa tiempos de riego y oxigenacion de raices.",
  "Scenario": "Escenario",
  "System stabilized": "Sistema estabilizado",
  "Scenario: Low water level": "Escenario: bajo nivel de agua",
  "Scenario: High temperature": "Escenario: alta temperatura",
  "Scenario: pH out of range": "Escenario: pH fuera de rango",
  "Scenario: Plant stress detected": "Escenario: estres de planta detectado",
  "All major readings are back inside the expected crop range.": "Todas las lecturas principales regresaron al rango esperado.",
  "Reservoir is below the minimum safe threshold.": "El deposito esta por debajo del umbral minimo seguro.",
  "Canopy temperature is above the recommended range.": "La temperatura del dosel esta arriba del rango recomendado.",
  "Nutrient solution is outside the active crop target range.": "La solucion nutritiva esta fuera del rango del cultivo activo.",
  "Combined readings suggest early water stress.": "Las lecturas combinadas sugieren estres hidrico temprano.",
  "Continue monitoring and capture weekly plant scans.": "Continua monitoreando y captura scans semanales.",
  "Refill the tank before running another irrigation cycle.": "Rellena el tanque antes de ejecutar otro ciclo.",
  "Improve airflow and add shade while monitoring humidity.": "Mejora el flujo de aire y agrega sombra mientras monitoreas humedad.",
  "Adjust pH slowly, circulate, and measure again.": "Ajusta pH lentamente, circula y mide de nuevo.",
  "Run a short irrigation cycle and inspect roots for oxygenation.": "Ejecuta un ciclo corto e inspecciona oxigenacion de raices.",
  "Lettuce needs at least": "La lechuga necesita al menos",
  "HydroSense IA helps students learn sustainable agriculture by connecting sensor data, irrigation decisions, and plant health analysis in one mobile workflow.": "HydroSense IA ayuda a estudiantes a aprender agricultura sostenible conectando datos de sensores, decisiones de riego y analisis de salud vegetal en un flujo movil.",
  "No se pudo iniciar sesion.": "No se pudo iniciar sesion."
};

export function tx(language: AppLanguage, text: string) {
  if (language === "en") {
    return text;
  }
  return textTranslations[text] ?? text;
}

export function translateSensorLabel(language: AppLanguage, label: string) {
  return tx(language, label);
}

export function translateCrop(language: AppLanguage, value: string) {
  const crops: Record<string, string> = {
    Lettuce: "Lechuga",
    Basil: "Albahaca",
    Strawberry: "Fresa",
    "Vegetative growth": "Crecimiento vegetativo",
    "Leaf production": "Produccion de hojas",
    Flowering: "Floracion"
  };
  return language === "es" ? crops[value] ?? value : value;
}

export function translateScenario(language: AppLanguage, id: string, field: "title" | "description" | "problem" | "action" | "result") {
  if (language === "en") {
    return "";
  }
  const scenarios: Record<string, Record<string, string>> = {
    stable: {
      title: "Sistema estable",
      description: "Regresa el sistema hidroponico a condiciones saludables de demo.",
      problem: "La clase necesita una linea base limpia antes de explicar la solucion.",
      action: "Estabilizar pH, nivel de agua, temperatura y estado de planta.",
      result: "Dashboard, monitoreo, alertas y reporte muestran un estado saludable."
    },
    "low-water": {
      title: "Bajo nivel de agua",
      description: "Muestra como la app detecta riesgo en el deposito y recomienda accion.",
      problem: "El deposito esta demasiado bajo para un riego confiable.",
      action: "Rellenar el tanque y ejecutar un ciclo manual corto.",
      result: "Aparece alerta de nivel de agua y las recomendaciones priorizan rellenar."
    },
    "high-temperature": {
      title: "Alta temperatura",
      description: "Simula riesgo de estres por calor durante una demo en aula.",
      problem: "La temperatura del aire supera la zona ideal del cultivo.",
      action: "Aumentar ventilacion y reducir luz solar directa.",
      result: "Aparece advertencia de temperatura con recomendaciones de enfriamiento."
    },
    "ph-imbalance": {
      title: "Desbalance de pH",
      description: "Demuestra monitoreo y correccion de solucion nutritiva.",
      problem: "El cambio de pH puede bloquear absorcion de nutrientes.",
      action: "Ajustar pH gradualmente y volver a medir despues de circular.",
      result: "La alerta de pH y la recomendacion nutritiva aparecen en el reporte."
    },
    "plant-stress": {
      title: "Estres de planta",
      description: "Crea una historia combinada de sensores e IA para jurado.",
      problem: "El scan y las lecturas ambientales sugieren estres temprano.",
      action: "Revisar riego, oxigenacion de raices y temperatura.",
      result: "Scan IA, alertas y recomendaciones apuntan a recuperacion de planta."
    }
  };
  return scenarios[id]?.[field] ?? "";
}

export function translateMaintenance(language: AppLanguage, id: string, field: "title" | "description" | "cadence") {
  if (language === "en") {
    return "";
  }
  const tasks: Record<string, Record<string, string>> = {
    tank: {
      title: "Revisar nivel del deposito",
      description: "Confirma que el tanque este por encima del minimo antes de iniciar clase.",
      cadence: "Diario"
    },
    "ph-calibration": {
      title: "Calibrar sensor pH",
      description: "Usa solucion de calibracion y registra la lectura en la bitacora.",
      cadence: "Semanal"
    },
    "pump-cleaning": {
      title: "Limpiar entrada de bomba",
      description: "Retira raices o particulas del filtro y tuberia.",
      cadence: "Semanal"
    },
    "root-check": {
      title: "Inspeccionar raices",
      description: "Busca raices blancas sanas y senales de baja oxigenacion.",
      cadence: "Dos veces por semana"
    },
    scan: {
      title: "Capturar scan de planta",
      description: "Toma una foto consistente para comparacion IA y evidencia.",
      cadence: "Semanal"
    }
  };
  return tasks[id]?.[field] ?? "";
}

export function translateRecommendation(language: AppLanguage, id: string, field: "title" | "reason" | "action", fallback: string) {
  if (language === "en") {
    return fallback;
  }
  const recs: Record<string, Record<string, string>> = {
    "rec-water": {
      title: "Rellenar deposito antes del siguiente ciclo",
      reason: "El cultivo necesita un nivel minimo de deposito para riego estable.",
      action: "Rellena el tanque, revisa el filtro de entrada y ejecuta un ciclo manual corto."
    },
    "rec-temp": {
      title: "Reducir temperatura del dosel",
      reason: "La temperatura actual esta por encima del rango objetivo del cultivo.",
      action: "Aumenta ventilacion, agrega sombra o aleja el sistema del sol directo."
    },
    "rec-ph": {
      title: "Corregir pH de solucion nutritiva",
      reason: "El pH esta fuera del rango recomendado para el cultivo activo.",
      action: "Ajusta pH gradualmente, circula 15 minutos y vuelve a medir."
    },
    "rec-stress": {
      title: "El riesgo de estres hidrico aumenta",
      reason: "Alta temperatura con baja humedad puede acelerar transpiracion.",
      action: "Usa riegos mas cortos y frecuentes hasta estabilizar condiciones."
    },
    "rec-scan": {
      title: "Dar seguimiento al scan IA",
      reason: "El ultimo scan detecto una condicion que requiere revision.",
      action: fallback
    },
    "rec-stable": {
      title: "El sistema opera dentro del plan de cultivo",
      reason: "Las lecturas estan dentro del rango esperado para la demo.",
      action: "Continua monitoreando y captura un scan semanal para el reporte."
    }
  };
  return recs[id]?.[field] ?? tx(language, fallback);
}
