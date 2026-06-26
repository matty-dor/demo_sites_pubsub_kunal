import { useEffect, type ReactNode } from 'react'
import { backendStorageEnabled } from '../config/storageMode'
import { refreshSeedDemoPayload } from '../store/eventPayloadsSlice'
import { useAppDispatch } from '../store/hooks'
import { ensureSeedDemoEvents } from '../store/mockEventsSlice'

/** Ensures the hardcoded demo events exist in Redux when using local (non-backend) storage. */
export function DemoSeedInitializer({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (backendStorageEnabled()) return
    dispatch(ensureSeedDemoEvents())
    dispatch(refreshSeedDemoPayload())
  }, [dispatch])

  return children
}
