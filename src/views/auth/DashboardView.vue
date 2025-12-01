<template>
  <v-app>
    <v-navigation-drawer app v-model="drawer" class="bg-blue-grey-darken-4" dark>
      <v-list nav dense>
        <v-list-item>
          <v-list-item-title class="text-h6 text-white">Menu</v-list-item-title>
        </v-list-item>

        <v-divider class="my-2"></v-divider>

        <v-list-item link @click="selectMenu('attendance')" :active="selectedMenu === 'attendance'">
          <v-list-item-icon>
            <v-icon>mdi-calendar-check</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Attendance Monitoring</v-list-item-title>
        </v-list-item>

        <v-list-item link @click="selectMenu('request')" :active="selectedMenu === 'request'">
          <v-list-item-icon>
            <v-icon>mdi-clipboard-text-question</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Request Features</v-list-item-title>
        </v-list-item>

        <v-spacer></v-spacer>

        <v-divider class="my-2"></v-divider>

        <v-list-item link @click="logout">
          <v-list-item-icon>
            <v-icon>mdi-logout</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Logout</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app color="#4B5320" dark>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-toolbar-title>Time Tracking Dashboard</v-toolbar-title>
    </v-app-bar>

    <v-main>
      <v-container fluid class="pa-6">
        <transition name="fade" mode="out-in">
          <component :is="currentComponent" key="selectedMenu" />
        </transition>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AttendanceMonitoring from '@/views/dashboard/AttendanceMonitoring.vue'
import RequestFeatures      from '@/views/dashboard/RequestFeatures.vue'
import api from '../services/api' // Axios instance for Laravel API

const drawer = ref(false)
const selectedMenu = ref('attendance')

const componentsMap = {
  attendance: AttendanceMonitoring,
  request: RequestFeatures,
}

const currentComponent = computed(() => componentsMap[selectedMenu.value] || AttendanceMonitoring)

const router = useRouter()

function selectMenu(menu) {
  selectedMenu.value = menu
}

// Logout function
async function logout() {
  try {
    // Call Laravel logout endpoint
    await api.post('/logout')
  } catch (err) {
    console.error('Logout error:', err)
  } finally {
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
    router.push('/login')
  }
}

// Protect dashboard: redirect if no token
onMounted(() => {
  const token = localStorage.getItem('token')
  if (!token) {
    router.push('/login')
  }
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
