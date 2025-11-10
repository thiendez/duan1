//main.js là file dầu tiên được chạy khi ứng dụng vuejs khởi tạo

import { createApp } from 'vue'
//App đây là nơi nhập thành phần gốc App.vue
// là nơi chứa các thành phần con và là điểm khởi đầu của ứng dụng
import App from './App.vue'
// đÂY LÀ nơi import các thư viện dùng chung cho toàn bộ hệ thống 
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// mọi ứng dụng vue đều bắt đầu bằng việc khởi tạo 1 instace
//createApp dùng để khởi tạo instace
createApp(App).mount('#app')
