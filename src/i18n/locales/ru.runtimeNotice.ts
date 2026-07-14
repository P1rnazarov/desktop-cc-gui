const ruRuntimeNotice = {
  runtimeNotice: {
    title: "Уведомления runtime",
    open: "Открыть уведомления runtime",
    minimize: "Свернуть",
    clear: "Очистить",
    emptyTitle: "Уведомлений runtime пока нет",
    emptyDescription:
      "Прогресс инициализации и ключевые ошибки появятся здесь.",
    statusIdle: "Ожидание",
    statusStreaming: "Выполняется",
    statusError: "Ошибка",
    severityInfo: "Инфо",
    severityWarning: "Предупреждение",
    severityError: "Ошибка",
    bootstrap: {
      start: "Инициализация локального состояния...",
      storageMigrationCheck: "Проверка миграции локального состояния...",
      inputHistoryRestore: "Восстановление истории ввода...",
      interfaceResources: "Загрузка ресурсов интерфейса...",
      mountShell: "Монтирование оболочки клиента...",
      localStorageMigrationFailed:
        "Миграция локального состояния не удалась. Запуск продолжается в degraded-режиме.",
      ready: "Инициализация клиента завершена.",
      failed: "Инициализация клиента не удалась. Перезагрузите и попробуйте снова.",
    },
    runtime: {
      startupPending: "{{workspace}}: runtime {{engine}} подключается...",
      resumePending:
        "{{workspace}}: проверка здоровья runtime не прошла. Пробуем восстановление.",
      ready: "{{workspace}}: runtime {{engine}} подключён",
      suspectStale:
        "{{workspace}}: проверка здоровья runtime не прошла. Пробуем восстановление.",
      cooldown: "{{workspace}}: восстановление runtime не удалось. Активен cooldown.",
      quarantined:
        "{{workspace}}: восстановление runtime не удалось, требуется внимание.",
      codexSessionStartHookSkipped:
        "Codex пропустил project SessionStart hook и создал сессию. Проверьте `.codex/hooks.json`; контекст проекта может быть неполным. ({{reason}})",
    },
    startup: {
      taskStarted:
        "Фоновая загрузка начата: {{task}} ({{phase}} / {{workspace}})",
      taskCompleted: "Фоновая загрузка завершена: {{task}} ({{durationMs}}ms)",
      taskFailed: "Фоновая загрузка не удалась: {{task}}",
      taskTimedOut:
        "Таймаут фоновой загрузки: {{task}}. Активен degraded-путь.",
      taskDegraded: "Фоновая загрузка в degraded: {{task}} ({{reason}})",
      taskCancelled: "Фоновая загрузка отменена: {{task}} ({{reason}})",
      commandCompleted:
        "Внутренняя команда завершена: {{command}} ({{workspace}} / {{durationMs}}ms)",
      commandFailed:
        "Внутренняя команда не удалась: {{command}} ({{workspace}} / {{durationMs}}ms)",
      shellReady: "Оболочка клиента готова",
      inputReady: "Ввод интерактивен",
      activeWorkspaceReady: "Первый экран активной рабочей области готов",
    },
    engine: {
      checking: "Проверка статуса {{engine}}...",
      ready: "{{engine}} готов",
      unavailable: "{{engine}} не установлен. Сначала установите его.",
      requiresLogin: "{{engine}} требует входа",
    },
    codex: {
      providerSelected:
        "Выбран {{name}}. Нажмите запись Codex, чтобы создать сессию.",
    },
    claude: {
      resumeCommandCopied:
        "Команда resume Claude скопирована. Если TUI /resume picker не показывает эту GUI-сессию, выполните claude --resume {{sessionId}} или /resume {{sessionId}} явно.",
    },
    error: {
      createSessionRecoveryRequired:
        "{{workspace}}: создание сессии не удалось, пока идёт восстановление runtime",
      threadTurnFailed: "Сбой сессии {{engine}}: {{message}}",
      codexSessionRecoverableFailure:
        "Соединение Codex прервано: предыдущая привязка сессии или runtime больше недействительны. Повторите или переподключитесь.",
    },
  },
};

export default ruRuntimeNotice;
