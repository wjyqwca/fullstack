import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 显式绑定 IPv4 回环地址。
    // 默认只监听 IPv6(::1)，当系统代理(如 Reqable/Clash)把 localhost 解析为
    // 127.0.0.1 去转发时连不上，浏览器会报 ERR_EMPTY_RESPONSE。
    host: '127.0.0.1',
  },
})
