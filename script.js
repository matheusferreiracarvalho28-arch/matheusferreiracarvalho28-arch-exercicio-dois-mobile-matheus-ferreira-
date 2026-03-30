const input = document.getElementById('taskInput');
const button = document.getElementById('addTaskBtn');
const list = document.getElementById('taskList');

function adicionarTarefa() {
    const taskText = input.value.trim();

    if (taskText !== "") {
        const li = document.createElement('li');
        li.innerHTML = `<span>●</span> ${taskText}`; // Adiciona um marcador visual
        
        list.appendChild(li);
        input.value = "";
        input.focus();
    }
}

// Escuta o clique do botão
button.addEventListener('click', adicionarTarefa);

// Permite adicionar apertando "Enter" no teclado
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        adicionarTarefa();
    }
});