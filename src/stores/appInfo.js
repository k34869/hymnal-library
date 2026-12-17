import ConfirmDialog from '~/components/business/dialog/ConfirmDialog.vue';
import { ref } from 'vue';
import { name, version, author } from '../../package.json';
import { compareVersion } from '~/utils/index.js';
import { dialogStore } from '~/stores/dialog';
import { snackbar } from 'mdui/functions/snackbar.js';

const appInfo = ref({
  name,
  version,
  author,
});

localStorage.prevTimeStamp = '1797232934829';

/**
 * 检查更新
 * @param {number} [timeInterval=48] 时间间隔( hours )
 * @param {boolean} [enableToast=false] 是否开启 Toast 提示
 * @returns {void}
 */
function checkUpdate(timeInterval = 48, enableToast = false) {
  const currentTimeStamp = Date.now();
  const timeDiffHours =
    (currentTimeStamp - localStorage.prevTimeStamp) / 3600000;

  if (timeDiffHours > timeInterval) {
    fetch('https://api.github.com/repos/k34869/hymnal-library/releases/latest')
      .then(response => {
        if (response.ok) {
          localStorage.prevTimeStamp = currentTimeStamp;
          response.json().then(({ tag_name: version }) => {
            if (compareVersion(version, appInfo.value.version) === 1) {
              dialogStore.title = '更新';
              dialogStore.open(ConfirmDialog, {
                message: '有新版本可用，是否前往下载?',
              });
              dialogStore.onSubmit = () => {
                window.open(
                  `https://mfbt5siz.cn-nb1.rainapp.top/d/hymnal-library/%E8%AF%97%E6%AD%8C%E5%BA%93${window.platformEndName}`,
                  '_blank',
                );
              };
            } else {
              if (enableToast)
                snackbar({
                  message: '🔔已是最新版',
                  autoCloseDelay: 3000,
                });
            }
          });
        } else {
          if (enableToast)
            snackbar({
              message: `❌${response.url} ${response.status}`,
              autoCloseDelay: 3000,
            });
        }
      })
      .catch(error => {
        if (enableToast)
          snackbar({
            message: `❌${error.message}`,
            autoCloseDelay: 3000,
          });
      });
  }
}

export { appInfo, checkUpdate };
