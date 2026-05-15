import { cozeWebSDK } from '@coze/web-sdk/js';
import './style.css';

const projectId = import.meta.env.VITE_COZE_PROJECT_ID;
const token = import.meta.env.VITE_COZE_TOKEN;

const fallback = document.getElementById('fallback');

function showError(message) {
  fallback.style.display = 'block';
  fallback.innerHTML = `
    <strong>智能助手暂未完成配置</strong><br />
    ${message}<br /><br />
    请检查 .env 文件或部署平台的环境变量。
  `;
}

function hideFallback() {
  if (fallback) {
    fallback.style.display = 'none';
  }
}

async function initCoze() {
  try {
    if (!projectId) {
      showError('缺少 VITE_COZE_PROJECT_ID。');
      return;
    }

    if (!token) {
      showError('缺少 VITE_COZE_TOKEN。');
      return;
    }

    cozeWebSDK.init({
      projectId,
      refreshToken: () => Promise.resolve(token)
    });

    hideFallback();
  } catch (error) {
    console.error(error);
    showError(error?.message || 'Coze Web SDK 初始化失败。');
  }
}

initCoze();
