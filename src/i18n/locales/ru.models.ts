const ruModels = {
  models: {
    selectModel: "Выбрать модель",
    addModel: "Добавить модель",
    refreshConfig: "Обновить конфиг",
    refreshingConfig: "Обновление...",
    refreshConfigFailed: "Не удалось обновить: {{message}}",
    claude: {},
    codex: {
      gpt56sol: {
        label: "gpt-5.6-sol",
        description: "Новейшая frontier-модель для агентного кодинга.",
      },
      gpt56terra: {
        label: "gpt-5.6-terra",
        description: "Сбалансированная агентная модель для повседневной работы.",
      },
      gpt56luna: {
        label: "gpt-5.6-luna",
        description: "Быстрая и доступная агентная модель для кодинга.",
      },
      gpt55: {
        label: "gpt-5.5",
        description:
          "Frontier-модель для сложного кода, исследований и реальных задач.",
      },
      gpt54: {
        label: "gpt-5.4",
        description: "Сильная модель для повседневного кодинга.",
      },
      gpt54mini: {
        label: "gpt-5.4-mini",
        description:
          "Маленькая, быстрая и экономичная модель для простых задач.",
      },
      gpt53codex: {
        label: "gpt-5.3-codex",
        description: "Модель, оптимизированная под код.",
      },
      gpt53codexSpark: {
        label: "gpt-5.3-codex-spark",
        description: "Ультрабыстрая модель для кодинга.",
      },
      gpt52: {
        label: "gpt-5.2",
        description: "Оптимизирована для профессиональной работы и долгих агентов.",
      },
    },
  },
};

export default ruModels;
