import {renderLotCard} from './renderLotCard.js';
import {bindActionButtons} from './modalActions.js';

export function loadLots() {
    const tbody = document.querySelector('#lots-container');

    window.axios.get('/api/lots')
        .then(response => {
            const lots = response.data.data;
            tbody.innerHTML = '';
            lots.forEach(lot => {
                tbody.innerHTML += renderLotCard(lot);
            });
            bindActionButtons();
        })
        .catch(error => {
            console.error('Ошибка при загрузке лотов:', error);
        });
}
