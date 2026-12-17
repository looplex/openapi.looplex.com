"use client"

import { RedocStandalone } from 'redoc'

const json = require('./v2_economic_activities.json')

// Nome de function component deve ser PascalCase
export default function EconomicActivities() {
  return (
    <RedocStandalone
      spec={json}
      options={{
        requiredPropsFirst: true,
        sortPropsAlphabetically: true,
        downloadFileName: 'openapi_looplex_EconomicActivities.json'
      }}
    />
  )
}