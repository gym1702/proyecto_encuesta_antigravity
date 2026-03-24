# Antigravity Survey Web App

Encuesta de satisfacción premium para los estudiantes del curso **Antigravity**. Implementada con HTML, CSS, JavaScript e integrada con n8n para procesos automatizados (Airtable + Email).

## 🚀 Características
- **Diseño Premium**: Interfaz moderna con Glassmorphism y tipografía *Outfit*.
- **Arquitectura Segura**: No incluye tokens de Airtable en el frontend. Toda la lógica sensible vive en el flujo de n8n.
- **Responsiva**: Adaptable a móviles y tablets.
- **Integraciones**: Conectada a través de un webhook de n8n.

## 📦 Instalación y Uso
1. Una vez clonado el repositorio, simplemente abre el archivo `index.html` en cualquier navegador.
2. Ingresa los datos solicitados (ID de estudiante, escalas de satisfacción y comentarios).
3. Pulsa "Enviar" y los datos se procesarán de forma segura a través de n8n.

## 🛡️ Seguridad y Buenas Prácticas
Este proyecto sigue el **Patrón Proxy Seguro**, utilizando **n8n** como middleware para gestionar las credenciales de Airtable. Esto evita que los tokens API queden expuestos al público.
