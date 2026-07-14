const ruEngineTaskOutput = {
  threadCompletion: {
    title: "Сессия завершена",
    project: "Проект",
    session: "Сессия",
  },

  engineTaskOutput: {
    label: "Инспектор вывода задачи",
    inspect: "Смотреть вывод",
    close: "Закрыть вывод задачи",
    engine: "Задача {{engine}}",
    identity: "Идентичность",
    telemetry: "Токены",
    recentOutput: "Недавний вывод",
    refresh: "Обновить",
    refreshing: "Обновление",
    pending: "Ожидание",
    telemetryPending: "Надёжных данных о токенах пока нет",
    outputUnavailable:
      "Вывод пока недоступен. Задача может ещё выполняться, или этот движок не отдаёт live-вывод.",
    artifactLive: "Обновлено из файла вывода задачи.",
    artifactTruncated: "Вывод длинный; показан самый свежий фрагмент.",
    artifactUnavailable: "Live-вывод недоступен. Сохраняем текущий снимок.",
    status: {
      running: "Выполняется",
      completed: "Завершено",
      error: "Ошибка",
      unavailable: "Недоступно",
    },
    tokens: {
      input: "Вход",
      cached: "Кэш",
      output: "Выход",
      total: "Всего",
    },
    telemetryStatus: {
      live: "Живые данные",
      estimated: "Оценка",
      pending: "Ожидание данных",
      unavailable: "Данные недоступны",
    },
  },
};

export default ruEngineTaskOutput;
