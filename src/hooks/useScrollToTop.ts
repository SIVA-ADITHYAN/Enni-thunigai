import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function useScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) return
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [pathname, hash])
}
