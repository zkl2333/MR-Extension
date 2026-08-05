<template>
  <div class="wrap">
    <h2 class="title">配置您的 Movie Bot</h2>
    <div v-for="(inst, index) in form.instances" :key="index" class="instance-item">
      <el-input v-model="inst.baseUrl" placeholder="请输入网址 eg:http://localhost:3000" style="margin-bottom: 5px" />
      <el-input v-model="inst.accessKey" placeholder="请输入秘钥" style="margin-bottom: 5px" />
      <el-button type="danger" size="small" @click="removeInstance(index)">删除该实例</el-button>
    </div>
    <el-form>
      <el-form-item>
        <el-button type="primary" size="small" @click="addInstance" :disabled="form.instances.length >= 5">添加新实例</el-button>
        <el-button type="primary" :loading="loading" @click="submit" style="margin-left: 10px">提交</el-button>
      </el-form-item>
    </el-form>
    <div class="help">
      <el-link type="primary" @click="openUrl('https://github.com/zkl2333/MR-Extension')">
        使用文档
      </el-link>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .wrap {
    flex: 1;
    .title {
      img {
        margin-right: 10px;
      }
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 30px;
    }
  }
  .help {
    text-align: right;
  }
  .instance-item {
    padding: 10px;
    border: 1px solid #eee;
    border-radius: 4px;
    margin-bottom: 10px;
  }
</style>

<script lang="ts" setup>
  import { ref, reactive } from "vue";
  import { openUrl } from "../utils/utils";

  const loading = ref(false);
  const form = reactive({
    instances: [{ baseUrl: "", accessKey: "" }],
  });

  chrome.storage.sync.get("instances", (result) => {
    if (result.instances && Array.isArray(result.instances) && result.instances.length > 0) {
      form.instances = result.instances;
    }
  });

  const addInstance = () => {
    if (form.instances.length < 10) {
      form.instances.push({ baseUrl: "", accessKey: "" });
    }
  };

  const removeInstance = (index: number) => {
    form.instances.splice(index, 1);
  };

  const submit = async () => {
    loading.value = true;
    const validInstances = form.instances.filter((inst) => inst.baseUrl && inst.accessKey);
    if (validInstances.length === 0) {
      loading.value = false;
      return;
    }
    chrome.storage.sync.set({ instances: validInstances });
    loading.value = false;
  };
</script>
