document.addEventListener('DOMContentLoaded', () => {
    const surveyForm = document.getElementById('survey-form');
    const thankYouSection = document.getElementById('thank-you');
    const submitBtn = document.getElementById('submit-btn');

    // N8N Webhook (Único punto de entrada seguro)
    // El frontend ya no contiene tokens de Airtable, protegiendo tus credenciales.
    const N8N_WEBHOOK_URL = 'https://gym1702.app.n8n.cloud/webhook-test/2d98773f-cbb1-4a30-9c8d-fb3ca95f9708';

    if (surveyForm) {
        surveyForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            // Interfaz de carga premium
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Enviando de forma segura... <span class="loader"></span>';

            const formData = new FormData(surveyForm);

            // Estructura JSON para el envío a n8n
            const payload = {
                id_estudiante: formData.get('id_estudiante'),
                nivel_satisfaccion: parseInt(formData.get('nivel_satisfaccion')),
                claridad_contenido: parseInt(formData.get('claridad_contenido')),
                aplicabilidad_practica: parseInt(formData.get('aplicabilidad_practica')),
                comentarios: formData.get('comentarios_adicionales') || '',
                meta: {
                    source: "Antigravity Survey Web",
                    timestamp: new Date().toISOString()
                }
            };

            try {
                // Comunicación directa con el webhook de n8n
                const response = await fetch(N8N_WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    throw new Error('Error en la integración del servidor');
                }

                // Éxito: Mostrar pantalla final
                surveyForm.classList.add('hidden');
                thankYouSection.classList.remove('hidden');

            } catch (error) {
                console.error('Error de red/seguridad:', error);
                alert('Hubo un error al procesar tu encuesta. Por favor, inténtalo de nuevo.');
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Enviar Encuesta';
            }
        });
    }

    // Feedback visual interactivo para los botones de escala
    const ratingLabels = document.querySelectorAll('.rating-group label');
    ratingLabels.forEach(label => {
        label.addEventListener('click', () => {
            label.style.transform = 'scale(0.95)';
            setTimeout(() => {
                label.style.transform = '';
            }, 100);
        });
    });
});
