export function renderLotCard(lot) {
    const statusColor = lot.status === 'active' ? 'success' : 'secondary';
    const statusLabel = lot.status === 'active' ? 'Активен' : 'Завершён';

    return `
        <div class="col-12 col-md-4 mb-4">
            <div class="card h-100 d-flex flex-column" data-id="${lot.id}">
                <img src="${lot.image}" class="card-img-top" alt="${lot.name}" style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${lot.name}</h5>

                    <p class="mb-1">
                        <strong>Цена:</strong> ${lot.price} у.е.
                    </p>

                    <span class="badge bg-${statusColor} align-self-start mb-3">${statusLabel}</span>

                    <div class="mt-auto d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary edit-btn">Редактировать</button>
                        <button class="btn btn-sm btn-outline-danger delete-btn">Удалить</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}
