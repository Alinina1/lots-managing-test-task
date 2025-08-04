import './bootstrap';
import './components/modalActions.js';
import {loadLots} from "./components/loadLots.js";
import {registerDeleteButtonListener, registerSubmitButtonListener} from "./components/modalActions.js";

document.addEventListener('DOMContentLoaded', () => {
    registerSubmitButtonListener();
    registerDeleteButtonListener();
    loadLots();
});
