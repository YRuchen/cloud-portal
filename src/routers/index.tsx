import { createBrowserRouter } from 'react-router'
import { microAppConfigs } from '~/qiankun/constants'
import Layout from '~/layout'

import type { RouteObject } from 'react-router'

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
  },
  ...microAppConfigs.map(v => ({
    path: `${v.activeRule}/*`,
    element: <Layout />,
  })),
]

export default createBrowserRouter(routes)
