export type HealthStatus = 'healthy' | 'attention' | 'action' | 'critical' | 'opportunity'
export type TaskStatus = 'completed' | 'in_progress' | 'needs_attention' | 'not_started'
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type IntegrationStatus = 'connected' | 'needs_setup' | 'coming_soon'
export type Severity = 'critical' | 'attention' | 'opportunity' | 'healthy'
export type WorkflowStatus = 'ready' | 'running' | 'completed' | 'needs_approval'
export type ClientCloseStatus = 'in_review' | 'ready' | 'blocked' | 'almost_done' | 'in_progress'
export type Language = 'en' | 'ar'

export interface Client {
  id: string
  name: string
  industry: string
  location: string
  revenueYtd: number
  monthlyRevenue: number
  cashBalance: number
  runwayMonths: number
  employees: number
  erp: string
  expensePlatform: string
  vatStatus: string
  closeMonth: string
  closeProgress: number
  aiConfidence: number
  attentionItems: number
  sla: string
  risk: RiskLevel
  owner: string
  status: ClientCloseStatus
}

export interface FinancialSystem {
  id: string
  name: string
  status: HealthStatus
  score: number
  description: string
}

export interface CloseTask {
  id: string
  name: string
  status: TaskStatus
  owner: string
  confidence: number
  lastUpdated: string
  summary: string
  checked: string[]
  found: string[]
  suggestedTreatment: string
  requiredDecision: string
  relatedDocuments: string[]
}

export interface AgentActivity {
  id: string
  label: string
  value: string | number
  unit?: string
}

export interface Signal {
  id: string
  title: string
  category: string
  severity: Severity
  summary: string
  drivers: string[]
  recommendedAction: string
  actionLabel: string
}

export interface ActionWorkflow {
  id: string
  title: string
  description: string
  steps: string[]
  status: WorkflowStatus
  timeSaved: string
  risk: RiskLevel
  owner: string
  automationLevel: string
  requiredApprovals: string
  primaryAction: string
  secondaryAction?: string
}

export interface ReportMetric {
  id: string
  name: string
  lastGenerated: string
  status: string
  insight: string
  chartType: 'line' | 'bar' | 'area' | 'donut'
}

export interface ExceptionItem {
  id: string
  title: string
  description: string
  amount?: string
  confidence?: string
  reason?: string
  recommendation?: string
  actions: string[]
  severity: Severity
}

export interface Integration {
  id: string
  name: string
  status: IntegrationStatus
  lastSync?: string
  dataTypes: string[]
  health?: HealthStatus
  description: string
}

export interface ComplianceControl {
  id: string
  name: string
  status: TaskStatus
  risk: RiskLevel
  summary: string
}

export interface ReviewerQueueItem {
  id: string
  title: string
  client: string
  priority: RiskLevel
  type: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  actions?: { label: string; type: string }[]
}

export interface Toast {
  id: string
  message: string
  type: 'success' | 'info' | 'warning'
}
