import axios from 'axios';
import {loadLots} from "./loadLots.js";
import {showToast} from "./notification.js";

let currentDeleteId = null;

const lotModal = new bootstrap.Modal(document.getElementById('lotModal'));
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));

export function registerSubmitButtonListener() {
    const lotForm = document.getElementById('lotForm');

    lotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.target;
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }

        const id = document.getElementById('lot-id').value;
        const name = document.getElementById('lot-name').value;
        const price = document.getElementById('lot-price').value;
        const status = document.getElementById('lot-status').value;
        const image = document.getElementById('lot-image').value;

        const data = {name, price, status, image};

        const request = id ? axios.put(`/api/lots/${id}`, data) : axios.post('/api/lots', data);

        request
            .then(() => {
                lotModal.hide();
                loadLots();
                showToast(id ? 'Лот обновлён' : 'Лот создан');
                form.reset();
                form.classList.remove('was-validated');
                document.getElementById('lot-id').value = '';
            })
            .catch(() => {
                showToast('Ошибка сохранения лота', true);
            });
    });
}

export function registerDeleteButtonListener() {
    document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
        if (!currentDeleteId) return;
        axios.delete(`/api/lots/${currentDeleteId}`)
            .then(() => {
                deleteModal.hide();
                loadLots();
                showToast('Лот удалён');
            })
            .catch(() => {
                showToast('Ошибка при удалении', true);
            });
    });
}

export function bindActionButtons() {
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.card');
            const id = card.dataset.id;

            axios.get(`/api/lots/${id}`)
                .then(({data}) => {
                    const lot = data.data;
                    document.getElementById('lot-id').value = lot.id;
                    document.getElementById('lot-name').value = lot.name;
                    document.getElementById('lot-price').value = lot.price;
                    document.getElementById('lot-status').value = lot.status;
                    document.getElementById('lot-image').value = lot.image ?? '';
                    lotModal.show();
                });
        });
    });

    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.card');
            currentDeleteId = card.dataset.id;
            deleteModal.show();
        });
    });

    document.getElementById('add-lot-btn')?.addEventListener('click', () => {
        document.getElementById('lotForm').reset();
        document.getElementById('lot-id').value = '';
        lotModal.show();
    });
}
