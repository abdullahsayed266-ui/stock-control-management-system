import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CheckSquare,
  Database,
  GitBranch,
  Info,
  ShieldAlert,
} from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { NavIcon } from '@/components/common/NavIcon'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { NAV_ITEMS } from '@/config/navigation'
import type { ModuleBlueprint } from '@/types'

interface ModuleBlueprintPageProps {
  blueprint: ModuleBlueprint
}

export function ModuleBlueprintPage({ blueprint }: ModuleBlueprintPageProps) {
  const navMeta = NAV_ITEMS.find((item) => item.path === blueprint.path)

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title={blueprint.title}
        description={blueprint.subtitle}
        badge={
          <Badge variant="navy">
            Scheduled: {blueprint.phaseLabel}
          </Badge>
        }
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        }
      />

      {/* Explicit Honest Status Notice */}
      <div
        role="status"
        className="flex items-start gap-3 rounded-lg border border-navy-200 bg-navy-50/70 px-4 py-3.5 text-navy-900 dark:border-navy-700/80 dark:bg-navy-900/40 dark:text-navy-100"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
        <div className="space-y-1 text-xs leading-relaxed">
          <p className="font-semibold">
            Not yet implemented in Phase 1 — Architectural Blueprint View
          </p>
          <p className="text-navy-700 dark:text-navy-200">
            Per project engineering rules, this module intentionally omits fake forms, mock CRUD buttons, or simulated database persistence. Real database operations, validation, and role-based security will be built in{' '}
            <span className="font-semibold">{blueprint.phaseLabel}</span>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Planned Capabilities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              {navMeta && (
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-teal-50 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
                  <NavIcon name={navMeta.iconName} className="h-4 w-4" />
                </div>
              )}
              <div>
                <CardTitle>Planned Functional Capabilities</CardTitle>
                <CardDescription>
                  Target deliverables for {blueprint.phaseLabel}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {blueprint.plannedCapabilities.map((cap, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-md border border-border/70 bg-muted/30 px-3.5 py-2.5 text-sm text-foreground"
                >
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Architecture & Dependencies */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Database className="h-4 w-4 text-navy-700 dark:text-teal-400" />
                PostgreSQL Tables
              </CardTitle>
              <CardDescription>Normalized tables backing this module</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1.5">
              {blueprint.databaseTables.map((table) => (
                <Badge key={table} variant="secondary" className="font-mono text-[11px]">
                  {table}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-navy-700 dark:text-teal-400" />
                Prerequisite Dependencies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {blueprint.dependencies.map((dep, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                    <span>{dep}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                Enforced Business Rules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                {blueprint.businessRules.map((rule, idx) => (
                  <li key={idx} className="border-l-2 border-border pl-3">
                    {rule}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
