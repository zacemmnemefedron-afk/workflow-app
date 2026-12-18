import type { RequestItem, RequestPriority, RequestStatus } from '~/types/workflow'
import { INITIAL_REQUESTS } from '~/utils/mockRequests'

export type ScenarioMode = 'normal' | 'loading' | 'empty' | 'error'

const EXTRA_REQUESTS: RequestItem[] = INITIAL_REQUESTS.map((item, idx) => ({
  ...item,
  id: String(1030 - idx),
  number: `#${1030 - idx}`,
  title: `${item.title} (архив)`
}))

export const useRequests = () => {
  const requests = useState<RequestItem[]>('workflow_requests', () => [
    ...structuredClone(INITIAL_REQUESTS),
    ...structuredClone(EXTRA_REQUESTS)
  ])
  const listDensity = useState<'comfortable' | 'compact'>('workflow_density', () => 'comfortable')

  const searchQuery = ref('')
  const statusFilter = ref<RequestStatus | 'all'>('all')
  const priorityFilter = ref<RequestPriority | 'all'>('all')
  const assignmentFilter = ref<'all' | 'unassigned' | 'mine'>('all')
  const sortOrder = ref<'newest' | 'oldest' | 'priority'>('newest')
  const currentPage = ref(1)
  const pageSize = 12
  const scenario = ref<ScenarioMode>('normal')

  const priorityWeight: Record<RequestPriority, number> = {
    critical: 4, high: 3, normal: 2, low: 1
  }

  const filteredRequests = computed(() => {
    if (scenario.value === 'empty') return []

    const list = requests.value.filter((item) => {
      const q = searchQuery.value.trim().toLowerCase()
      const matchesSearch = !q || item.title.toLowerCase().includes(q) || item.number.toLowerCase().includes(q)
      const matchesStatus = statusFilter.value === 'all' || item.status === statusFilter.value
      const matchesPriority = priorityFilter.value === 'all' || item.priority === priorityFilter.value
      const matchesAssignment =
        assignmentFilter.value === 'all' ||
        (assignmentFilter.value === 'unassigned' && !item.assignee) ||
        (assignmentFilter.value === 'mine' && item.assignee === 'Анна Кузнецова')
      return matchesSearch && matchesStatus && matchesPriority && matchesAssignment
    })

    return [...list].sort((a, b) => {
      if (sortOrder.value === 'oldest') return Number(a.id) - Number(b.id)
      if (sortOrder.value === 'priority') return priorityWeight[b.priority] - priorityWeight[a.priority]
      return Number(b.id) - Number(a.id)
    })
  })

  const totalPages = computed(() => Math.max(1, Math.ceil(filteredRequests.value.length / pageSize)))

  const paginatedRequests = computed(() => {
    const start = (currentPage.value - 1) * pageSize
    return filteredRequests.value.slice(start, start + pageSize)
  })

  watch([searchQuery, statusFilter, priorityFilter, assignmentFilter, sortOrder], () => {
    currentPage.value = 1
  })

  const stats = computed(() => ({
    newCount: 6,
    inProgressCount: 4,
    waitingCount: 4,
    resolvedCount: 2
  }))

  const getRequestById = (id: string) => computed(() => requests.value.find(r => r.id === id))

  const addComment = (id: string, text: string) => {
    const req = requests.value.find(r => r.id === id)
    if (!req || !text.trim()) return
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    req.comments.push({ id: `c-${Date.now()}`, author: 'Анна Кузнецова', time, text: text.trim() })
    req.timeline.push({ id: `t-${Date.now()}`, time, description: 'Анна Кузнецова оставила комментарий' })
  }

  const createRequest = (payload: { title: string; client: string; category: string; priority: RequestPriority; description: string }) => {
    const nextNum = 1043 + requests.value.length - 24
    requests.value.unshift({
      id: String(nextNum),
      number: `#${nextNum}`,
      title: payload.title,
      description: payload.description || 'Описание не указано.',
      client: payload.client || 'АО «Вектор»',
      category: payload.category || 'Общие вопросы',
      assignee: null,
      status: 'new',
      priority: payload.priority,
      createdAt: 'Сегодня, сейчас',
      deadline: 'Завтра, 18:00',
      comments: [],
      timeline: [{ id: `t-${Date.now()}`, time: 'Сейчас', description: 'Анна Кузнецова создала заявку' }]
    })
    scenario.value = 'normal'
    currentPage.value = 1
  }

  const resetFilters = () => {
    searchQuery.value = ''
    statusFilter.value = 'all'
    priorityFilter.value = 'all'
    assignmentFilter.value = 'all'
    sortOrder.value = 'newest'
    currentPage.value = 1
    scenario.value = 'normal'
  }

  return {
    requests,
    filteredRequests,
    paginatedRequests,
    currentPage,
    totalPages,
    pageSize,
    listDensity,
    searchQuery,
    statusFilter,
    priorityFilter,
    assignmentFilter,
    sortOrder,
    scenario,
    stats,
    getRequestById,
    addComment,
    createRequest,
    resetFilters
  }
}


