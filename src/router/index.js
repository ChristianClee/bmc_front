/*eslint-disable*/
import Vue from 'vue';
import VueRouter from 'vue-router';

//Do not change store or routes import.
//Exact match alias set to support
//dotenv customizations.
import store from '../store';
import routes from './routes';

Vue.use(VueRouter);

const router = new VueRouter({
  base: process.env.BASE_URL,
  routes,
  linkExactActiveClass: 'nav-link--current',
});
const authentication = () => store.getters['authentication/isLoggedIn'];
const downloading = () => store.getters['startRequestGlobal/downloading'];
const pathLogin = '/login';
const pathLoading = '/login/preloading';

// if (process.env.NODE_ENV === 'production') {
  router.beforeEach((to, from, next) => {
    const pathCurrent = to.path;
    if (to.matched.some((record) => record.meta.requiresAuth)) {
      if (!authentication() && pathCurrent != pathLogin) {
        next(pathLogin);
      } else if (!downloading() && pathCurrent != pathLoading) {
        next(pathLoading);
      } else {
        next();
        return;
      }
    } else {
      next();
    }
  });
// } else {
//   router.beforeEach((to, from, next) => {
//     const pathCurrent = to.path;
//     if (to.matched.some((record) => record.meta.requiresAuth)) {
//         if (!downloading() && pathCurrent != pathLoading) {
//         next(pathLoading);
//       } else {
//         next();
//         return;
//       } 
//     }
//     else {
//       next();
//     }
//   });
// }

export default router;
