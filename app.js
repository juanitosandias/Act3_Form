const addForm = document.getElementById('formulario');
addForm.addEventListener('submit', (e) => {
    if (!addForm.checkValidity() === false) {
        e.preventDefault();
        e.stopImmediatePropagation();
        addForm.classList.add('was-validated');
        return false;
    }
    addForm.classList.add('was-validated');
    return true;
});