import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import CounterView from '../views/CounterView.vue'
import TodoView from '../views/TodoView.vue'
import ConfirmingView from '@/views/ConfirmingView.vue'
import SearchProduct from '@/views/SearchProduct.vue'
import SearchBox from '@/views/SearchBox.vue'
import WindowWidth from '@/views/WindowWidth.vue'
import AsyncComposable from '@/views/AsyncComposable.vue'
import RegistrationView from '@/views/RegistrationView.vue'
import FocusView from '@/views/FocusView.vue'
import MessageLog from '@/views/MessageLog.vue'
import ScrollTracker from '@/views/ScrollTracker.vue'
import Tasks2 from '@/views/Tasks2.vue'
import Counter2View from '@/views/Counter2View.vue'
import CartView from '@/views/CartView.vue'
import FormView from '@/views/FormView.vue'
import SincronizationView from '@/views/SincronizationView.vue'
import ArtiklListView from '@/views/ArtiklListView.vue'
import ValidationView from '@/views/ValidationView.vue'
import AccountView from '@/views/AccountView.vue'
import QueryView from '@/views/QueryView.vue'
import { watchEffect } from 'vue'
import WatchEffectView from '@/views/WatchEffectView.vue'
import BaseModalParentView from '@/views/BaseModalParentView.vue'
import SearchFilterParentView from '@/views/SearchFilterParentView.vue'
import TimerParentView from '@/views/TimerParentView.vue'
import OtpInputView from '@/views/OtpInputView.vue'
import RateView from '@/views/RateView.vue'
import ConfirmView from '@/views/ConfirmView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView
    },
    {
      path: "/about",
      name: "about",
      component: AboutView
    },
    {
      path: "/contact",
      name: "contact",
      component: ContactView
    },
    {
      path: "/counter",
      name: "counter",
      component: CounterView
    },
    {
      path: "/todo",
      name: "todo",
      component: TodoView
    },
    {
      path: "/confirming",
      name: "confirming",
      component: ConfirmingView
    },
    {
      path: "/search-product",
      name: "search product",
      component: SearchProduct
    },
    {
      path: "/search-box",
      name: "search box",
      component: SearchBox
    },
    {
      path: "/window-width",
      name: "window width",
      component: WindowWidth
    },
    {
      path: "/async-composable",
      name: "async composable",
      component: AsyncComposable
    },
    {
      path: "/register",
      name: "register",
      component: RegistrationView
    },
    {
      path: "/focus",
      name: "focus",
      component: FocusView
    },
    {
      path: "/message-log",
      name: "message log",
      component: MessageLog
    },
    {
      path: "/scroll-tracker",
      name: "scroll tracker",
      component: ScrollTracker
    },
    {
      path: "/tasks-2",
      name: "tasks 2",
      component: Tasks2
    },
    {
      path: "/counter2",
      name: "counter2",
      component: Counter2View
    },
    {
      path: "/cart",
      name: "cart",
      component: CartView
    },
    {
      path: "/form",
      name: "form",
      component: FormView
    },
    {
      path: "/sincronization",
      name: "sincronization",
      component: SincronizationView
    },
    {
      path: "/artikl-list",
      name: "artikl list",
      component: ArtiklListView
    },
    {
      path: "/validation",
      name: "validation",
      component: ValidationView
    },
    {
      path: "/account",
      name: "account",
      component: AccountView
    },
    {
      path: "/query",
      name: "query",
      component: QueryView
    },
    {
      path: "/watch-effect",
      name: "watch effect",
      component: WatchEffectView
    },
    {
      path: "/base-modal",
      name: "base modal",
      component: BaseModalParentView
    },
    {
      path: "/search-filter",
      name: "search filter",
      component: SearchFilterParentView
    },
    {
      path: "/timer",
      name: "timer",
      component: TimerParentView
    },
    {
      path: "/otp-input",
      name: "otp input",
      component: OtpInputView
    },
    {
      path: "/rate",
      name: "rate",
      component: RateView
    },
    {
      path: "/confirm",
      name: "confirm",
      component: ConfirmView
    },
  ],
})

export default router