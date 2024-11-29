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
const isAuthentication = () => store.getters['authentication/isLoggedIn'];
const isDownloading = () => store.getters['startRequestGlobal/downloading'];

const pathLogin = '/login';
const pathLoading = '/login/preloading';
const pathChangePassword = '/change-password';

router.beforeEach((to, from, next) => {
  const pathCurrent = to.path;
  
  if (to.matched.some((record) => record.meta.requiresAuth)) {
      if (!isAuthentication()) {        
        next(pathLogin);
      }
      else if(pathCurrent == pathChangePassword){
        next()
      }
      else if (!isDownloading() && pathCurrent != pathLoading) {
        next(pathLoading);
      } else {
        next();
        return;
      }
    } else {
      next();
    }
  });

export default router;
