# Changelog

## [2025-01-17] - Funcionalidad: Click en label envía el texto como prompt

### Añadido
- **Envío automático del texto del label**: Ahora cuando se hace clic en el botón del prompt inicial, se envía automáticamente el mismo texto que se muestra en el label
- **Sincronización label-prompt**: Tanto el `label` como el `prompt` del STARTER_PROMPTS ahora usan la misma frase aleatoria

### Modificado
- **lib/config.ts**: 
  - Creada variable `selectedMessage` que almacena una frase aleatoria seleccionada
  - Modificado STARTER_PROMPTS para usar `selectedMessage` tanto en `label` como en `prompt`
  - Eliminado el prompt fijo "Enganxa aquí text, URL o notícia a verificar..."

### Objetivo
- Permitir que el usuario envíe directamente el contenido del label como mensaje al hacer clic
- Mejorar la experiencia de usuario al hacer más intuitivo el uso de los prompts sugeridos

## [2025-01-17] - Corrección: Implementación de labels aleatorios para prompts

### Corregido
- **Error en implementación anterior**: Se había modificado incorrectamente el GREETING cuando lo que se necesitaba era cambiar el label del prompt inicial

### Añadido
- **Labels aleatorios para prompts**: Se implementó un sistema de labels aleatorios para el prompt inicial en lugar del greeting
- **Array LABEL_MESSAGES**: Creado en `lib/config.ts` con tres frases específicas para el label:
  - "Pedro Sánchez anuncia que el govern eliminarà tots els impostos durant 2025 per compensar la inflació"
  - "https://www.eldiario.es/sociedad/gobierno-financiara-atencion-24-horas-personas-ela-500-millones-euros_1_12700428.html"
  - "Estudi científic confirma que beure 3 litres de cafè al dia elimina el risc de malalties cardíaques"
- **Función getRandomLabel()**: Función que selecciona aleatoriamente una frase del array para el label

### Modificado
- **lib/config.ts**: 
  - **REVERTIDO**: GREETING a su valor original "Com puc ajudar-te avui?"
  - Añadido array LABEL_MESSAGES y función getRandomLabel()
  - Modificado STARTER_PROMPTS para usar getRandomLabel() en el campo label
  - Eliminado el sistema de greeting aleatorio (era incorrecto)
- **components/ChatKitPanel.tsx**: 
  - **REVERTIDO**: Importación y uso de GREETING original en lugar de getRandomGreeting
  - Restaurado startScreen.greeting para usar GREETING estático

### Objetivo
- Mostrar diferentes labels en el prompt inicial cada vez que se carga la aplicación
- Mantener el greeting original "Com puc ajudar-te avui?" como estaba previsto
- Proporcionar contenido dinámico en el label del prompt, no en el saludo

## [Configuración de Localización] - 2024-12-30

### Localización de ChatKit
- ✅ Agregada configuración de `locale: 'es'` en ChatKitPanel.tsx
- ✅ Configurada localización para español en la interfaz de ChatKit
- 🎯 **Objetivo**: Cambiar textos de interfaz:
  - "Chat history" → "Historial de chat"
  - "Today" → "Hoy" (en español)
- 📝 **Nota**: Para "Today" → "Avui" (catalán), cambiar `locale: 'es'` por `locale: 'ca'`

### Archivos Modificados
- `components/ChatKitPanel.tsx`: Agregada configuración de locale en useChatKit

## [Despliegue Local] - 2024-12-30

### Configuración Inicial
- ✅ Creado archivo `.env.local` copiando desde `.env.example`
  - Configuradas variables de entorno para OpenAI API Key
  - Configurado NEXT_PUBLIC_CHATKIT_WORKFLOW_ID para ChatKit
- ✅ Instaladas dependencias del proyecto con `npm install`
  - 400 paquetes instalados exitosamente
  - 0 vulnerabilidades encontradas
- ✅ Iniciado servidor de desarrollo con `npm run dev`
  - Aplicación disponible en http://localhost:3000
  - Aplicación funcionando correctamente sin errores

### Tecnologías Utilizadas
- Next.js 15.5.4
- React 19.2.0
- OpenAI ChatKit React Component
- TailwindCSS 4
- TypeScript 5

### Estado del Proyecto
- ✅ Proyecto desplegado exitosamente en entorno local
- ✅ Servidor de desarrollo ejecutándose en puerto 3000
- ✅ Variables de entorno configuradas correctamente
- ✅ Aplicación lista para desarrollo y pruebas