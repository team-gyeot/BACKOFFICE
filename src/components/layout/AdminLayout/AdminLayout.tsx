import { Outlet, useMatches } from 'react-router'
import { SideNav } from '@/components/layout/SideNav/SideNav'
import { contentStyle, layoutStyle, mainStyle } from './AdminLayout.css.ts'

export type RouteHandle = {
  title?: string
}

export function AdminLayout() {
  const matches = useMatches()
  const title = [...matches]
    .reverse()
    .map((match) => (match.handle as RouteHandle | undefined)?.title)
    .find(Boolean)

  return (
    <div className={layoutStyle}>
      <SideNav />
      <div className={mainStyle}>
        {title ? <title>{title}</title> : null}
        <div className={contentStyle}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
