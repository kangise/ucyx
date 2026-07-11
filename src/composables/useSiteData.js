import { computed } from 'vue'
import ucyxLogo from '../assets/images/ucyx-logo.png'

export const siteImages = {
  ucyxLogo
}

export const servicePageRoutes = {
  novochoice: '/services/novochoice',
  go: '/services/go',
  emergingMedia: '/services/emerging-media',
  localization: '/services/localization',
  mmm: '/services/mmm'
}

export const servicePageKeys = ['novochoice', 'go', 'emergingMedia', 'localization', 'mmm']

export const serviceRouteMap = {
  [servicePageRoutes.novochoice]: 'novochoice',
  [servicePageRoutes.go]: 'go',
  [servicePageRoutes.emergingMedia]: 'emergingMedia',
  [servicePageRoutes.localization]: 'localization',
  [servicePageRoutes.mmm]: 'mmm'
}

export function useServiceData(t) {
  const servicePageEntries = computed(() =>
    servicePageKeys.map((key) => ({
      key,
      href: servicePageRoutes[key],
      ...(t.value.servicePages?.[key] || {})
    }))
  )

  function activeServicePageForKey(key) {
    if (!key) return null
    return t.value.servicePages?.[key] || null
  }

  function servicePageRelated(activeKey) {
    return servicePageEntries.value.filter((entry) => entry.key !== activeKey)
  }

  return {
    servicePageEntries,
    activeServicePageForKey,
    servicePageRelated
  }
}
