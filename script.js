// O código só será executado após o carregamento completo do conteúdo do HTML
document.addEventListener('DOMContentLoaded', () => {

    // Elementos do DOM
    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('date');
    const registerBtn = document.getElementById('register-btn');
    const recordsList = document.getElementById('records-list');
    const geolocationStatus = document.getElementById('geolocation-status');
    const confirmationModal = document.getElementById('confirmation-modal');
    const modalText = document.getElementById('modal-text');

    // Tipos de registro em sequência
    const recordTypes = ["Retorno Intervalo", "Saída"];
    let currentRecordIndex = 0;

    // Função para atualizar o relógio
    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    // Função para atualizar a data
    function updateDate() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = now.toLocaleDateString('pt-BR', options);
    }

    // Função para mostrar o modal de confirmação
    function showConfirmation(message) {
        modalText.textContent = message;
        confirmationModal.classList.remove('hidden');
        setTimeout(() => {
            confirmationModal.querySelector('div').classList.remove('scale-95', 'opacity-0');
        }, 10); // Pequeno delay para a transição funcionar

        setTimeout(() => {
            confirmationModal.querySelector('div').classList.add('scale-95', 'opacity-0');
            setTimeout(() => confirmationModal.classList.add('hidden'), 300);
        }, 2500); // O modal desaparece após 2.5 segundos
    }

    // Função para adicionar um novo registro à lista
    function addRecord(type, time) {
        const recordDiv = document.createElement('div');
        recordDiv.className = 'bg-gray-100 p-3 rounded-lg flex justify-between items-center text-sm animate-fade-in';
        recordDiv.innerHTML = `
            <p class="font-medium">${type}</p>
            <p class="font-mono bg-white px-2 py-1 rounded-md text-gray-700">${time}</p>
        `;
        // Adiciona o novo registro no topo da lista
        recordsList.insertBefore(recordDiv, recordsList.firstChild);
    }

    // Função para buscar geolocalização
    function getGeolocation() {
        if (navigator.geolocation) {
            geolocationStatus.textContent = 'Obtendo localização...';
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    geolocationStatus.textContent = `Localização obtida com sucesso.`;
                    console.log(`Coordenadas: ${latitude}, ${longitude}`);
                },
                (error) => {
                    geolocationStatus.textContent = 'Não foi possível obter a localização.';
                    console.error("Erro de Geolocalização:", error.message);
                }
            );
        } else {
            geolocationStatus.textContent = 'Geolocalização não é suportada neste navegador.';
        }
    }

    // Event listener para o botão de registrar
    registerBtn.addEventListener('click', () => {
        if (currentRecordIndex >= recordTypes.length) {
            showConfirmation("Todos os pontos do dia já foram registrados.");
            registerBtn.disabled = true;
            registerBtn.textContent = "JORNADA FINALIZADA";
            registerBtn.classList.add('bg-gray-400', 'cursor-not-allowed');
            registerBtn.classList.remove('bg-indigo-600', 'hover:bg-indigo-700');
            return;
        }

        const now = new Date();
        const timeString = now.toLocaleTimeString('pt-BR');
        const recordType = recordTypes[currentRecordIndex];

        // Adiciona o registro na UI
        addRecord(recordType, timeString);
        
        // Mostra a confirmação
        showConfirmation(`Registro de "${recordType}" realizado às ${timeString}.`);

        // Avança para o próximo tipo de registro
        currentRecordIndex++;
        
        // Busca a geolocalização
        getGeolocation();
    });

    // Inicializa o relógio e a data
    setInterval(updateClock, 1000);
    updateClock();
    updateDate();
});
