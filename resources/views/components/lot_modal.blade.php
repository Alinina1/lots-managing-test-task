<div class="modal fade" id="lotModal" tabindex="-1" aria-labelledby="lotModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <form id="lotForm" novalidate>
                <div class="modal-header">
                    <h5 class="modal-title" id="lotModalLabel">Добавить / Редактировать лот</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button>
                </div>
                <div class="modal-body">
                    <input type="hidden" id="lot-id">

                    <div class="mb-3">
                        <label for="lot-name" class="form-label">Название</label>
                        <input type="text" class="form-control" id="lot-name" required>
                        <div class="invalid-feedback">Пожалуйста, введите название.</div>
                    </div>

                    <div class="mb-3">
                        <label for="lot-price" class="form-label">Цена</label>
                        <input type="number" class="form-control" id="lot-price" min="0" required>
                        <div class="invalid-feedback">Введите корректную цену (0 или больше).</div>
                    </div>

                    <div class="mb-3">
                        <label for="lot-image" class="form-label">Ссылка на изображение</label>
                        <input type="url" class="form-control" id="lot-image" required>
                        <div class="invalid-feedback">Введите корректный URL изображения.</div>
                    </div>

                    <div class="mb-3">
                        <label for="lot-status" class="form-label">Статус</label>
                        <select class="form-select" id="lot-status" required>
                            <option value="active">Активен</option>
                            <option value="finished">Завершён</option>
                        </select>
                        <div class="invalid-feedback">Выберите статус лота</div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="submit" class="btn btn-primary">Сохранить</button>
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Отмена</button>
                </div>
            </form>
        </div>
    </div>
</div>
