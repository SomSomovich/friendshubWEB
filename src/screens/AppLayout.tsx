import { Outlet, useMatch } from 'react-router-dom'
import { CallOverlay } from '../components/call/CallOverlay'
import { ScreenBoundary } from '../components/ErrorBoundary'
import { AppSidebar } from '../components/layout/AppSidebar'
import { UserProfileModal } from '../components/profile/UserProfileModal'
import { InstallBanner } from '../components/pwa/InstallBanner'
import { OfflineBanner } from '../components/pwa/OfflineBanner'
import { PushPrompt } from '../components/pwa/PushPrompt'
import { useAccountConnection } from '../hooks/useAccountConnection'
import { usePushRegistration } from '../hooks/usePushRegistration'
import { ROUTES } from '../router/paths'
import { cn } from '../utils/cn'

/**
 * The shell: a conversation list beside the open conversation.
 *
 * The two panels are switched with CSS rather than a layout state, so both
 * survive a resize. Below `md` only one is visible: the list on `/app` itself,
 * and the routed screen everywhere else (a conversation, settings, a creation
 * flow) — each of which offers its own way back. From `md` up both are shown and
 * the routed screen owns the remaining width.
 *
 * The shell is also what owns the live connection, because every screen below it
 * assumes messages keep arriving while the user is somewhere else in the app.
 */
export function AppLayout() {
  const onIndex = useMatch({ path: ROUTES.app, end: true }) !== null
  useAccountConnection()
  usePushRegistration()

  return (
    <div className="app-viewport flex min-h-0 flex-col bg-bg text-fg">
      {/* The two notices belong to the shell rather than to a screen: they are
          about the app itself, and both would otherwise be repeated in every
          screen that could be showing when the network drops. */}
      <OfflineBanner />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div
          className={cn(
            'w-full min-w-0 flex-col md:flex md:w-80 md:shrink-0',
            // Below `md` this panel *is* the screen, so it slides in like one.
            // From `md` up it is a fixed column that never moves, and an
            // animation there would be motion for its own sake.
            onIndex ? 'flex animate-fh-drawer md:animate-none' : 'hidden',
          )}
        >
          {/* Its own boundary: a row that cannot be assembled must not take the
              open conversation down with it. */}
          <ScreenBoundary scope="conversation list" resetOnNavigation={false}>
            <AppSidebar />
          </ScreenBoundary>
        </div>

        <main className={cn('min-h-0 min-w-0 flex-1 flex-col overflow-hidden md:flex', onIndex ? 'hidden' : 'flex')}>
          <ScreenBoundary scope="screen">
            <Outlet />
          </ScreenBoundary>
        </main>
      </div>

      <InstallBanner />

      {/* One dialog for every avatar in the app; see the component's note. */}
      <UserProfileModal />
      <PushPrompt />

      {/* Above every screen in the shell, because a call is not a screen's
          property: it can start from a header, a menu or a profile, and it has
          to be visible whichever of them the user is on. Its own boundary, so a
          call that cannot be drawn costs the call and not the app. */}
      <ScreenBoundary scope="call overlay" resetOnNavigation={false}>
        <CallOverlay />
      </ScreenBoundary>
    </div>
  )
}
