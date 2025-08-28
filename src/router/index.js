import { createRouter, createWebHistory } from 'vue-router';

// Import form components
import LoginForm from '@/component/loginform.vue';
import SignupForm from '@/component/SignupForm.vue';
import userprofile from '@/component/userprofile.vue';
import volunteer from '@/component/volunteer.vue';
import organizer from '@/component/organizer.vue';
import logoutbutton from '@/component/logoutbutton.vue';


const routes = [
 
  { path: '/login',
    name: 'Login',
    component: LoginForm
  },
  {
    path: '/signup',
    name: 'Signup',
    component: SignupForm
  },
  {
    path: '/volunteer',
    name: 'Volunteer',
    component: volunteer
  },
  {
    path: '/organizer',
    name: 'organizer',
    component: organizer
  },
  {
    path: '/userprofile',
    name: 'Userprofile',
    component: userprofile
  },
  {
    path: '/logoutbutton',
    name: 'Logoutbutton',
    component: logoutbutton
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
