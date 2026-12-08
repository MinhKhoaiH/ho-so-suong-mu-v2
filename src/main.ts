import './ui/styles/main.css';
import { AppController } from './ui/appController';

const appEl = document.getElementById('app');
const vignetteEl = document.getElementById('sanity-vignette');
const toastEl = document.getElementById('toast-container');
const modalRoot = document.getElementById('modal-root');

if (appEl && vignetteEl && toastEl && modalRoot) {
  new AppController(appEl, vignetteEl, toastEl, modalRoot);
} else {
  console.error('[boot] Thieu phan tu DOM goc de khoi dong Ho So Pho Suong Mu v2.');
}
