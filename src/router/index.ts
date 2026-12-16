import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../components/Layout.vue'
import Home from '../components/Home.vue'
import OpeningBids from '../components/OpeningBids.vue'
import ClubResponses from '../components/ClubResponses.vue'
import DiamondResponses from '../components/DiamondResponses.vue'
import HeartResponses from '../components/HeartResponses.vue'
import SpadeResponses from '../components/SpadeResponses.vue'
import NoTrumpResponses from '../components/NoTrumpResponses.vue'
import TwoClubResponses from '../components/TwoClubResponses.vue'
import TwoNoTrumpResponses from '../components/TwoNoTrumpResponses.vue'
import PreemptiveOpeningBid from '../components/PreemptiveOpeningBid.vue'
import SlamBids from '../components/SlamBids.vue'
import DefensiveBidding from '../components/DefensiveBidding.vue'
import OpeningLeadAndSignals from '../components/OpeningLeadAndSignals.vue'
import PartnerRotation from '../components/PartnerRotation.vue'
import Sci21Home from '../systems/scientific-21/Home.vue'
import Sci21OpeningBids from '../systems/scientific-21/pages/OpeningBids.vue'
import Sci21ClubResponses from '../systems/scientific-21/pages/ClubResponses.vue'
import Sci21DiamondResponses from '../systems/scientific-21/pages/DiamondResponses.vue'
import Sci21HeartResponses from '../systems/scientific-21/pages/HeartResponses.vue'
import Sci21SpadeResponses from '../systems/scientific-21/pages/SpadeResponses.vue'
import Sci21NoTrumpResponses from '../systems/scientific-21/pages/NoTrumpResponses.vue'
import Sci21TwoClubResponses from '../systems/scientific-21/pages/TwoClubResponses.vue'
import Sci21TwoNoTrumpResponses from '../systems/scientific-21/pages/TwoNoTrumpResponses.vue'
import Sci21PreemptiveOpeningBid from '../systems/scientific-21/pages/PreemptiveOpeningBid.vue'
import Sci21SlamBids from '../systems/scientific-21/pages/SlamBids.vue'
import Sci21DefensiveBidding from '../systems/scientific-21/pages/DefensiveBidding.vue'
import Sci21OpeningLeadAndSignals from '../systems/scientific-21/pages/OpeningLeadAndSignals.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80
      }
    }
    return savedPosition || { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home,
          name: 'Home'
        },
        {
          path: '/opening',
          component: OpeningBids
        },
        {
          path: '/club-responses',
          component: ClubResponses
        },
        {
          path: '/diamond-responses',
          component: DiamondResponses
        },
        {
          path: '/heart-responses',
          component: HeartResponses
        },
        {
          path: '/spade-responses',
          component: SpadeResponses
        },

        {
          path: '/notrump-responses',
          component: NoTrumpResponses
        },
        {
          path: '/two-club-responses',
          component: TwoClubResponses
        },
        {
          path: '/two-notrump-responses',
          component: TwoNoTrumpResponses
        },
        {
          path: '/preemptive-opening-bid',
          component: PreemptiveOpeningBid
        },
        {
          path: '/slam-bids',
          component: SlamBids
        },
        {
          path: "/defensive-bidding",
          component: DefensiveBidding
        },
        {
          path: "/opening-lead-and-signals",
          component: OpeningLeadAndSignals
        },
        // 科学二盖一体系
        {
          path: '/sci21',
          component: Sci21Home,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/opening',
          component: Sci21OpeningBids,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/club-responses',
          component: Sci21ClubResponses,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/diamond-responses',
          component: Sci21DiamondResponses,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/heart-responses',
          component: Sci21HeartResponses,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/spade-responses',
          component: Sci21SpadeResponses,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/notrump-responses',
          component: Sci21NoTrumpResponses,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/two-club-responses',
          component: Sci21TwoClubResponses,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/two-notrump-responses',
          component: Sci21TwoNoTrumpResponses,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/preemptive-opening-bid',
          component: Sci21PreemptiveOpeningBid,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/slam-bids',
          component: Sci21SlamBids,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/defensive-bidding',
          component: Sci21DefensiveBidding,
          meta: { systemId: 'sci21' }
        },
        {
          path: '/sci21/opening-lead-and-signals',
          component: Sci21OpeningLeadAndSignals,
          meta: { systemId: 'sci21' }
        }
      ]
    },
    // 独立页面 - 不使用 Layout 模板
    {
      path: "/partner-rotation",
      component: PartnerRotation,
      name: 'PartnerRotation'
    }
  ]
})

export default router 