import { createSSRApp } from 'vue';
// 引入 Pinia 状态管理
import * as Pinia from 'pinia'; 

import App from './App.vue';

export function createApp() {
  const app = createSSRApp(App);

  app.use(Pinia.createPinia());

  return {
    app,
    Pinia 
  };
}