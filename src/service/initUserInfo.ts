import { getMyAccount } from "@/service/mbot";
import { useStore, Store } from "@/stores/store";
import { ref } from "vue";

// 获取本地存储的数据
const setAuthData = async (store: Store) => {
  const { baseUrl, accessKey, instances } = await chrome.storage.sync.get(["baseUrl", "accessKey", "instances"]);
  if (baseUrl && accessKey) {
    store.authData = { baseUrl, accessKey };
  }
  if (instances && Array.isArray(instances)) {
    store.instances = instances;
  }
  if (store.authData || store.instances.length > 0) {
    const [res] = await getMyAccount();
    if (res) {
      store.userInfo = res;
    }
  }
};

export const initUserInfo = () => {
  const loading = ref(true);
  // 初始化
  const store = useStore();
  setAuthData(store).finally(() => {
    loading.value = false;
  });
  // 监听本地存储变化
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "sync") {
      if (changes.baseUrl || changes.accessKey) setAuthData(store);
    }
  });
  return loading;
};
