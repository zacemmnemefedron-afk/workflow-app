import type { RequestItem } from '~/types/workflow'

export const STATUS_LABELS: Record<RequestItem['status'], string> = {
  new: 'Новая',
  assigned: 'Назначена',
  in_progress: 'В работе',
  waiting: 'Ожидание',
  resolved: 'Решена',
  closed: 'Закрыта'
}

export const PRIORITY_LABELS: Record<RequestItem['priority'], string> = {
  critical: 'Критический',
  high: 'Высокий',
  normal: 'Обычный',
  low: 'Низкий'
}

export const INITIAL_REQUESTS: RequestItem[] = [
  {
    id: '1042',
    number: '#1042',
    title: 'Не работает доступ к CRM',
    description: 'После обновления не удаётся войти в CRM. При попытке входа появляется сообщение «Доступ запрещён». Проблема затрагивает отдел продаж.',
    client: 'АО «Вектор»',
    category: 'Доступ и учётные записи',
    assignee: null,
    status: 'new',
    priority: 'high',
    createdAt: '5 октября, 09:14',
    deadline: 'Сегодня, 13:14',
    comments: [
      { id: 'c1', author: 'Мария Смирнова', time: '09:14', text: 'Не можем войти с рабочих компьютеров. Нужна помощь.' }
    ],
    timeline: [
      { id: 't1', time: '09:14', description: 'Мария создала заявку' }
    ]
  },
  {
    id: '1041',
    number: '#1041',
    title: 'Ошибка выгрузки отчёта',
    description: 'При экспорте ежемесячного реестра в Excel возвращается ошибка 500.',
    client: 'ООО «Сфера»',
    category: 'Отчётность',
    assignee: null,
    status: 'new',
    priority: 'critical',
    createdAt: '5 октября, 08:50',
    deadline: 'Сегодня, 11:50',
    comments: [],
    timeline: [{ id: 't1', time: '08:50', description: 'Клиент создал заявку' }]
  },
  {
    id: '1040',
    number: '#1040',
    title: 'Подключить нового сотрудника',
    description: 'Необходимо создать корпоративную почту и выдать права в системе.',
    client: 'АО «Вектор»',
    category: 'Доступ и учётные записи',
    assignee: 'Брунгильда Б.',
    status: 'assigned',
    priority: 'normal',
    createdAt: '5 октября, 08:30',
    deadline: 'Сегодня, 17:00',
    comments: [],
    timeline: [
      { id: 't1', time: '08:30', description: 'Заявка создана' },
      { id: 't2', time: '08:45', description: 'Назначен исполнитель: Брунгильда Б.' }
    ]
  },
  {
    id: '1039',
    number: '#1039',
    title: 'Обновить сертификат',
    description: 'Истекает срок действия SSL-сертификата на тестовом контуре.',
    client: 'ООО «Пульс»',
    category: 'Инфраструктура',
    assignee: 'Брунгильда Б.',
    status: 'waiting',
    priority: 'high',
    createdAt: '4 октября, 17:20',
    deadline: 'Сегодня, 15:00',
    comments: [
      { id: 'c1', author: 'Брунгильда Б.', time: '17:40', text: 'Запросили доступ к панели регистратора у клиента.' }
    ],
    timeline: [
      { id: 't1', time: '17:20', description: 'Заявка создана' },
      { id: 't2', time: '17:40', description: 'Переведена в статус «Ожидание»' }
    ]
  },
  {
    id: '1038',
    number: '#1038',
    title: 'Настроить резервное копирование',
    description: 'Настроить ежедневный бэкап базы данных в облачное хранилище.',
    client: 'ООО «Сфера»',
    category: 'Инфраструктура',
    assignee: 'Олег С.',
    status: 'in_progress',
    priority: 'normal',
    createdAt: '4 октября, 16:10',
    deadline: 'Завтра, 12:00',
    comments: [],
    timeline: [
      { id: 't1', time: '16:10', description: 'Заявка создана' },
      { id: 't2', time: '16:30', description: 'Олег С. взял заявку в работу' }
    ]
  },
  {
    id: '1037',
    number: '#1037',
    title: 'Сбой печати документов',
    description: 'Сетевой принтер на 3 этаже не принимает задания из 1С.',
    client: 'ООО «Пульс»',
    category: 'Оборудование',
    assignee: 'Брунгильда Б.',
    status: 'resolved',
    priority: 'low',
    createdAt: '4 октября, 14:05',
    deadline: '4 октября, 18:00',
    comments: [
      { id: 'c1', author: 'Брунгильда Б.', time: '15:10', text: 'Перезапустили службу спулера печати, всё работает.' }
    ],
    timeline: [
      { id: 't1', time: '14:05', description: 'Заявка создана' },
      { id: 't2', time: '15:10', description: 'Заявка решена' }
    ]
  },
  {
    id: '1036',
    number: '#1036',
    title: 'Изменить права доступа',
    description: 'Открыть доступ бухгалтерии к разделу актов сверки.',
    client: 'АО «Вектор»',
    category: 'Доступ и учётные записи',
    assignee: null,
    status: 'new',
    priority: 'normal',
    createdAt: '4 октября, 13:40',
    deadline: 'Завтра, 14:00',
    comments: [],
    timeline: [{ id: 't1', time: '13:40', description: 'Заявка создана' }]
  },
  {
    id: '1035',
    number: '#1035',
    title: 'Ошибка авторизации в кабинете',
    description: 'Не приходит СМС-код подтверждения при входе в личный кабинет.',
    client: 'ООО «Пульс»',
    category: 'Доступ и учётные записи',
    assignee: 'Олег С.',
    status: 'assigned',
    priority: 'high',
    createdAt: '4 октября, 12:15',
    deadline: 'Сегодня, 16:00',
    comments: [],
    timeline: [{ id: 't1', time: '12:15', description: 'Заявка создана' }]
  },
  {
    id: '1034',
    number: '#1034',
    title: 'Подключить почтовый ящик',
    description: 'Добавить общий ящик info@sfera.demo для отдела маркетинга.',
    client: 'ООО «Сфера»',
    category: 'Почта',
    assignee: 'Брунгильда Б.',
    status: 'closed',
    priority: 'low',
    createdAt: '3 октября, 17:00',
    deadline: '4 октября, 12:00',
    comments: [],
    timeline: [{ id: 't1', time: '17:00', description: 'Заявка закрыта' }]
  },
  {
    id: '1033',
    number: '#1033',
    title: 'Недоступен файловый сервер',
    description: 'Сетевой диск Z не открывается у половины офиса.',
    client: 'АО «Вектор»',
    category: 'Инфраструктура',
    assignee: 'Брунгильда Б.',
    status: 'in_progress',
    priority: 'critical',
    createdAt: '3 октября, 15:20',
    deadline: 'Сегодня, 12:30',
    comments: [],
    timeline: [{ id: 't1', time: '15:20', description: 'Заявка в работе' }]
  },
  {
    id: '1032',
    number: '#1032',
    title: 'Изменить контакты компании',
    description: 'Обновить номер телефона и юридический адрес в карточке клиента.',
    client: 'ООО «Пульс»',
    category: 'Справочники',
    assignee: 'Олег С.',
    status: 'closed',
    priority: 'low',
    createdAt: '3 октября, 11:45',
    deadline: '4 октября, 11:00',
    comments: [],
    timeline: [{ id: 't1', time: '11:45', description: 'Заявка закрыта' }]
  },
  {
    id: '1031',
    number: '#1031',
    title: 'Проверить интеграцию',
    description: 'Сверить передачу лидов с сайта в CRM за последние сутки.',
    client: 'ООО «Сфера»',
    category: 'Интеграции',
    assignee: 'Брунгильда Б.',
    status: 'waiting',
    priority: 'normal',
    createdAt: '3 октября, 10:00',
    deadline: 'Завтра, 10:00',
    comments: [],
    timeline: [{ id: 't1', time: '10:00', description: 'Ожидается ответ от подрядчика' }]
  }
]


