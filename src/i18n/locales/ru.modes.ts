const ruModes = {
  // Permission modes
  modes: {
    selectMode: "Выбрать режим",
    default: {
      label: "Обычный режим",
      tooltip: "Стандартное поведение разрешений",
      description:
        "Требует ручного подтверждения каждой операции — подходит для осторожной работы",
    },
    plan: {
      label: "Режим плана",
      tooltip: "Режим плана — только анализ",
      description:
        "Использует только read-only инструменты и готовит план на утверждение",
    },
    acceptEdits: {
      label: "Режим агента",
      tooltip: "Автоматически принимать правки файлов",
      description:
        "Автоматически принимает создание/редактирование файлов, меньше подтверждений",
    },
    bypassPermissions: {
      label: "Авто-режим",
      tooltip: "Обходить все проверки разрешений",
      description:
        "Полная автоматизация без проверок разрешений [Используйте осторожно]",
    },
  },

  claudeModes: {
    default: {
      label: "Режим предложений (Preview)",
      tooltip:
        "Preview-режим подтверждений Claude Code. Некоторые сценарии могут деградировать, пока approval bridge не завершён.",
      description:
        "Доступен как preview для проверки стандартного потока разрешений Claude. При деградации UI должен направить в режим Plan.",
    },
    plan: {
      label: "Режим плана",
      tooltip: "Read-only анализ Claude Code.",
      description:
        "Использует read-only инструменты для анализа и планирования перед действиями.",
    },
    acceptEdits: {
      label: "Авто-правки",
      tooltip:
        "Режим авто-правок Claude Code. Не включён в текущей фазе rollout.",
      description:
        "Режим недоступен, пока семантика подтверждений Claude не проверена.",
    },
    bypassPermissions: {
      label: "Полный авто",
      tooltip: "Режим Claude Code без проверок разрешений.",
      description:
        "Автономное выполнение: запись файлов и команды без подтверждений. Используйте осторожно.",
    },
  },

  // Codex-specific modes
  codexModes: {
    default: {
      label: "Предложения (approval)",
      tooltip:
        "Codex approval_policy=untrusted — спрашивает перед правками файлов и shell-командами.",
      description:
        "Самый безопасный вариант. Каждая запись или команда требует вашего одобрения.",
    },
    plan: {
      label: "Режим плана",
      tooltip: "Режим плана — только анализ",
      description:
        "Использует только read-only инструменты и готовит план на утверждение",
    },
    acceptEdits: {
      label: "Авто-правки",
      tooltip:
        "Codex approval_policy=auto-edit — автоматически применяет патчи файлов, shell всё ещё спрашивает.",
      description:
        "Автосоздание и правка файлов через apply_patch с подтверждением команд.",
    },
    bypassPermissions: {
      label: "Полный авто",
      tooltip:
        "Codex approval_policy=never — команды и запись файлов без запросов (sandbox рабочей области всё равно действует).",
      description:
        "Hands-off режим. Codex сразу выполняет правки и shell-команды.",
    },
  },
};

export default ruModes;
