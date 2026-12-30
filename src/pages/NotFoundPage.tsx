import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800 dark:bg-navy-900/70 dark:text-teal-300">
        <Compass className="h-6 w-6" />
      </div>
      <h1 className="mt-4 text-xl font-bold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
        The requested route does not match any Stock Control module. Use the sidebar navigation or return to the dashboard.
      </p>
      <Button asChild className="mt-5">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" />
          Return to Dashboard
        </Link>
      </Button>
    </div>
  )
}
