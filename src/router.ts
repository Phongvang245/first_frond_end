import { createRouter, createWebHistory } from "vue-router";
import Customer from "./modules/customer/Customer.vue";
import Layout from "./components/layouts/Layout.vue";
import Login from "./modules/auth/Login.vue";
import { authGuard } from "./common/guards/auth.guard";
import Register from "./modules/customer/Register.vue";
import CourseCategory from "./modules/course-category/CourseCategory.vue";
import Course from "./modules/auth/course/Course.vue";

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: 'customer',
        name: 'customer',
        component: Customer,
      },
      {
        path:'coursecategory',
        name:'coursecategory',
        component:CourseCategory,
      },
      {
        path: 'course',
        name: 'course',
        component: Course,
      }
    ],
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: {
      skipAuthCheck: true,
    },
  },
  {
    path: "/register",
    name: "register",
    component: Register, 
    meta: {
      skipAuthCheck: true,
    },
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

authGuard(router);

export default router;
