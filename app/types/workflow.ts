export type RequestStatus = 'new' | 'assigned' | 'in_progress' | 'waiting' | 'resolved' | 'closed'
export type RequestPriority = 'critical' | 'high' | 'normal' | 'low'

export interface CommentItem {
  id: string
  author: string
  time: string
  text: string
}

export interface TimelineEvent {
  id: string
  time: string
  description: string
}

export interface RequestItem {
  id: string
  number: string
  title: string
  description: string
  client: string
  category: string
  assignee: string | null
  status: RequestStatus
  priority: RequestPriority
  createdAt: string
  deadline: string
  comments: CommentItem[]
  timeline: TimelineEvent[]
}




