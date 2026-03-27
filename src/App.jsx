import { useMemo, useState } from "react";

const data = [
  {
    id: "spruce",
    name: "Ель 🌲",
    tag: "producer",
    description:
      "Продуцент. Образует первичное органическое вещество и служит источником энергии для растительноядных животных.",
  },
  {
    id: "blueberry",
    name: "Черника 🫐",
    tag: "producer",
    description:
      "Продуцент лесного подлеска. Её ягоды и побеги служат пищей для животных.",
  },
  {
    id: "pine",
    name: "Сосна 🌲",
    tag: "producer",
    description:
      "Продуцент. Формирует органическое вещество за счёт фотосинтеза.",
  },
  {
    id: "grass",
    name: "Трава 🌿",
    tag: "producer",
    description:
      "Продуцент. Источник пищи для многих растительноядных организмов.",
  },
  {
    id: "hare",
    name: "Заяц 🐇",
    tag: "consumer1",
    description:
      "Консумент I порядка. Питается побегами, корой и травянистыми растениями.",
  },
  {
    id: "mouse",
    name: "Мышь 🐁",
    tag: "consumer1",
    description:
      "Консумент I порядка. Питается семенами, ягодами и другой растительной пищей.",
  },
  {
    id: "deer",
    name: "Олень 🦌",
    tag: "consumer1",
    description:
      "Консумент I порядка. Питается травой, листьями и побегами растений.",
  },
  {
    id: "fox",
    name: "Лиса 🦊",
    tag: "consumer2",
    description:
      "Консумент II порядка. Хищник, охотится на мелких травоядных животных.",
  },
  {
    id: "owl",
    name: "Сова 🦉",
    tag: "consumer2",
    description:
      "Консумент II порядка. Питается мышами и другими мелкими животными.",
  },
  {
    id: "hawk",
    name: "Ястреб 🦅",
    tag: "consumer3",
    description:
      "Консумент III порядка. Высший хищник, завершающий пищевую цепь.",
  },
  {
    id: "wolf",
    name: "Волк 🐺",
    tag: "consumer3",
    description:
      "Консумент III порядка. Крупный хищник, питается травоядными и более слабыми хищниками.",
  },
  {
    id: "mushroom",
    name: "Гриб 🍄",
    tag: "decomposer",
    description:
      "Редуцент. Разлагает остатки организмов и возвращает вещества в почву.",
  },
  {
    id: "bacteria",
    name: "Бактерии 🧫",
    tag: "decomposer",
    description:
      "Редуценты. Участвуют в разложении органических остатков до простых веществ.",
  },
  {
    id: "worms",
    name: "Черви 🪱",
    tag: "decomposer",
    description:
      "Редуценты. Перерабатывают органические остатки и улучшают почву.",
  },
];

const levels = [
  { id: "decomposer", label: "Редуценты" },
  { id: "producer", label: "Продуценты" },
  { id: "consumer1", label: "Консументы I" },
  { id: "consumer2", label: "Консументы II" },
  { id: "consumer3", label: "Консументы III" },
];

const foodLinks = {
  spruce: ["hare", "deer"],
  blueberry: ["hare", "mouse", "deer"],
  pine: ["hare", "deer"],
  grass: ["hare", "mouse", "deer"],
  hare: ["fox", "wolf", "hawk"],
  mouse: ["fox", "owl", "hawk"],
  deer: ["wolf"],
  fox: ["wolf"],
  owl: ["hawk"],
  hawk: [],
  wolf: [],
  mushroom: [],
  bacteria: [],
  worms: [],
};

const tasks = [
  {
    id: 1,
    title: "Задание №1 — Знание / Понимание",
    topic: "Классификация организмов по трофическим уровням",
    instruction:
      "Из банка данных выберите всех консументов первого порядка и разместите их на соответствующем уровне экологической пирамиды. Сравните их количество с количеством продуцентов.",
    check: (placed) => {
      const c1 = placed.consumer1 || [];
      const producers = placed.producer || [];
      const ok =
        c1.some((o) => o.id === "hare") &&
        c1.some((o) => o.id === "mouse");

      return {
        ok,
        text: ok
          ? `✅ Верно. На уровне консументов I находятся растительноядные организмы. Сейчас в модели консументов I: ${c1.length}, продуцентов: ${producers.length}.`
          : "❌ Для задания №1 нужно разместить на уровне Консументы I растительноядных животных, например зайца и мышь.",
      };
    },
  },
  {
    id: 2,
    title: "Задание №2 — Анализ / Оценка",
    topic: "Устойчивость экосистемы",
    instruction:
      "Сконструируйте полную пирамиду. Затем удалите из модели звено «Заяц». Проанализируйте, как это повлияет на лису и чернику.",
    check: (placed, removedHare) => {
      const full =
        (placed.decomposer || []).length >= 1 &&
        (placed.producer || []).length >= 1 &&
        (placed.consumer1 || []).length >= 1 &&
        (placed.consumer2 || []).length >= 1 &&
        (placed.consumer3 || []).length >= 1;

      if (!full) {
        return {
          ok: false,
          text: "❌ Сначала соберите полную пирамиду: редуценты, продуценты, консументы I, II и III.",
        };
      }

      if (!removedHare) {
        return {
          ok: false,
          text: "❌ Теперь удалите из модели зайца кнопкой ниже и снова проверьте задание.",
        };
      }

      return {
        ok: true,
        text: "✅ После удаления зайца кормовая база части хищников сокращается: численность лисицы начинает снижаться, а черники становится больше, потому что один из растительноядных исчез.",
      };
    },
  },
  {
    id: 3,
    title: "Задание №3 — Синтез / Создание",
    topic: "Проектирование агроценоза",
    instruction:
      "Представьте устойчивую модель поля пшеницы. Подберите виды, которые помогут уменьшить потери урожая от вредителей без пестицидов, и объясните свой выбор.",
    check: () => ({
      ok: true,
      text: "💡 Пример ответа: пшеница — продуцент, насекомые-вредители — консументы I, полезные хищники — консументы II. Такая цепь помогает естественно уменьшать численность вредителей.",
    }),
  },
  {
    id: 4,
    title: "Задание №4 — Знание / Анализ",
    topic: "Поиск продуцентов",
    instruction:
      "Разместите в пирамиде не менее трёх продуцентов. Объясните, почему именно они должны находиться в основании экологической пирамиды.",
    check: (placed) => {
      const producers = placed.producer || [];
      const ok = producers.length >= 3;
      return {
        ok,
        text: ok
          ? `✅ Верно. В основании пирамиды размещено ${producers.length} продуцента(ов). Именно продуценты первыми запасают энергию и создают органическое вещество.`
          : "❌ Для задания №4 нужно разместить минимум трёх продуцентов на уровне «Продуценты».",
      };
    },
  },
  {
    id: 5,
    title: "Задание №5 — Понимание / Применение",
    topic: "Редуценты в экосистеме",
    instruction:
      "Найдите редуцентов и разместите их на соответствующем уровне. Объясните, почему без них круговорот веществ нарушается.",
    check: (placed) => {
      const decomposers = placed.decomposer || [];
      const ok = decomposers.length >= 2;
      return {
        ok,
        text: ok
          ? `✅ Верно. В модели размещено ${decomposers.length} редуцента(ов). Они разлагают остатки организмов и возвращают вещества в почву.`
          : "❌ Для задания №5 нужно разместить хотя бы двух редуцентов.",
      };
    },
  },
  {
    id: 6,
    title: "Задание №6 — Анализ",
    topic: "Хищники разных порядков",
    instruction:
      "Разместите одного консумента II порядка и одного консумента III порядка. Сравните их роль в цепи питания.",
    check: (placed) => {
      const c2 = placed.consumer2 || [];
      const c3 = placed.consumer3 || [];
      const ok = c2.length >= 1 && c3.length >= 1;
      return {
        ok,
        text: ok
          ? "✅ Верно. Консументы II порядка питаются травоядными, а консументы III порядка часто выступают высшими хищниками и завершают цепь питания."
          : "❌ Для задания №6 нужно разместить хотя бы одного консумента II порядка и одного консумента III порядка.",
      };
    },
  },
  {
    id: 7,
    title: "Задание №7 — Применение",
    topic: "Построение короткой цепи питания",
    instruction:
      "Соберите короткую цепь питания из трёх звеньев: продуцент → консумент I → консумент II. Затем проверьте её в блоке «Цепи питания».",
    check: () => ({
      ok: true,
      text: "💡 Пример короткой цепи: Черника → Мышь → Сова или Трава → Заяц → Лиса. Проверьте свою цепь в специальном блоке ниже.",
    }),
  },
  {
    id: 8,
    title: "Задание №8 — Анализ / Оценка",
    topic: "Поток энергии",
    instruction:
      "Введите для продуцентов значение 20000 кДж и рассчитайте энергию для консументов I, II и III порядка по правилу 10%.",
    check: () => ({
      ok: true,
      text: "💡 Ожидаемый ответ: 20000 → 2000 → 200 → 20 кДж. Проверьте это в аналитическом модуле энергии.",
    }),
  },
  {
    id: 9,
    title: "Задание №9 — Синтез",
    topic: "Альтернативные пищевые цепи",
    instruction:
      "Составьте две разные правильные цепи питания с разными консументами II или III порядка. Сравните их между собой.",
    check: () => ({
      ok: true,
      text: "💡 Пример: Черника → Мышь → Сова и Трава → Заяц → Лиса → Волк. Чем длиннее цепь, тем меньше энергии доходит до её вершины.",
    }),
  },
  {
    id: 10,
    title: "Задание №10 — Оценка / Вывод",
    topic: "Роль биоразнообразия",
    instruction:
      "Разместите в пирамиде несколько организмов одного трофического уровня. Объясните, почему наличие разных видов делает экосистему устойчивее.",
    check: (placed) => {
      const producerCount = (placed.producer || []).length;
      const c1Count = (placed.consumer1 || []).length;
      const ok = producerCount >= 2 || c1Count >= 2;
      return {
        ok,
        text: ok
          ? "✅ Верно. Чем больше видов на одном уровне, тем устойчивее экосистема: при исчезновении одного вида его функцию частично могут выполнять другие."
          : "❌ Для задания №10 разместите хотя бы два организма на одном и том же трофическом уровне.",
      };
    },
  },
];

export default function App() {
  const [producerEnergy, setProducerEnergy] = useState("10000");
  const [energyInputs, setEnergyInputs] = useState({
    consumer1: "",
    consumer2: "",
    consumer3: "",
  });
  const [energyResult, setEnergyResult] = useState("");

  const [drag, setDrag] = useState(null);
  const [placed, setPlaced] = useState({});
  const [msg, setMsg] = useState("Перетащи организм");
  const [highlight, setHighlight] = useState({});
  const [activeTaskId, setActiveTaskId] = useState(1);
  const [taskResult, setTaskResult] = useState("");
  const [removedHare, setRemovedHare] = useState(false);

  const [chain, setChain] = useState([]);
  const [chainResult, setChainResult] = useState("");
  const [selectedInfo, setSelectedInfo] = useState(null);

  const [populations, setPopulations] = useState({
    producers: 100,
    consumer1: 80,
    consumer2: 50,
    consumer3: 25,
    decomposers: 60,
  });
  const [simulationLog, setSimulationLog] = useState(
    "Симуляция ещё не запускалась."
  );

  const activeTask = useMemo(
    () => tasks.find((t) => t.id === activeTaskId),
    [activeTaskId]
  );

  const addToPlaced = (level, obj) => {
    const current = placed[level] || [];
    if (current.some((item) => item.id === obj.id)) return current;
    return [...current, obj];
  };

  const drop = (level) => {
    const obj = data.find((o) => o.id === drag);
    if (!obj) return;

    if (obj.tag === level) {
      setPlaced((prev) => ({ ...prev, [level]: addToPlaced(level, obj) }));
      setHighlight((prev) => ({ ...prev, [level]: "green" }));
      setMsg(`✅ Верно: ${obj.name} размещён(а) правильно`);
    } else {
      setHighlight((prev) => ({ ...prev, [level]: "red" }));
      setMsg("❌ Ошибка! Проверь трофический уровень");
      setTimeout(() => {
        setHighlight((prev) => ({ ...prev, [level]: null }));
      }, 1000);
    }
  };

  const getColor = (level) => {
    if (highlight[level] === "green") return "bg-green-100 border-green-500";
    if (highlight[level] === "red") return "bg-red-100 border-red-500";
    return "bg-white border-gray-300";
  };

  const removeOrganism = (level, id) => {
    setPlaced((prev) => ({
      ...prev,
      [level]: (prev[level] || []).filter((item) => item.id !== id),
    }));
  };

  const removeHare = () => {
    const exists = (placed.consumer1 || []).some((o) => o.id === "hare");
    if (!exists) {
      setMsg("❌ Сначала помести зайца на уровень Консументы I");
      return;
    }

    setPlaced((prev) => ({
      ...prev,
      consumer1: (prev.consumer1 || []).filter((o) => o.id !== "hare"),
    }));
    setRemovedHare(true);
    setMsg("ℹ️ Заяц удалён из модели");
  };

  const checkTask = () => {
    const result = activeTask.check(placed, removedHare);
    setTaskResult(result.text);
  };

  const checkEnergy = () => {
    const p = Number(producerEnergy);

    if (!p || p <= 0) {
      setEnergyResult("❌ Введи корректное число для продуцентов.");
      return;
    }

    const expectedC1 = Math.round(p * 0.1);
    const expectedC2 = Math.round(expectedC1 * 0.1);
    const expectedC3 = Math.round(expectedC2 * 0.1);

    const ok =
      Number(energyInputs.consumer1) === expectedC1 &&
      Number(energyInputs.consumer2) === expectedC2 &&
      Number(energyInputs.consumer3) === expectedC3;

    if (ok) {
      setEnergyResult(
        `✅ Верно. По правилу 10%: Консументы I = ${expectedC1} кДж, Консументы II = ${expectedC2} кДж, Консументы III = ${expectedC3} кДж.`
      );
    } else {
      setEnergyResult(
        `❌ Ошибка. Правильные значения: Консументы I = ${expectedC1} кДж, Консументы II = ${expectedC2} кДж, Консументы III = ${expectedC3} кДж.`
      );
    }
  };

  const addToChain = (id) => {
    const organism = data.find((item) => item.id === id);
    if (!organism) return;
    setChain((prev) => [...prev, organism]);
  };

  const clearChain = () => {
    setChain([]);
    setChainResult("");
    setSelectedInfo(null);
  };

  const checkChain = () => {
    if (chain.length < 2) {
      setChainResult("❌ Добавь минимум два организма в цепь питания.");
      return;
    }

    let valid = true;

    for (let i = 0; i < chain.length - 1; i++) {
      const current = chain[i];
      const next = chain[i + 1];
      const allowed = foodLinks[current.id] || [];

      if (!allowed.includes(next.id)) {
        valid = false;
        break;
      }
    }

    if (chain[0].tag !== "producer") {
      valid = false;
    }

    if (valid) {
      setChainResult(
        "✅ Цепь питания составлена верно. Поток энергии идёт последовательно от продуцента к консументам."
      );
    } else {
      setChainResult(
        "❌ Ошибка в цепи питания. Проверь, кто кем питается, и начни цепь с продуцента."
      );
    }
  };

  const runSimulation = () => {
    const hasFullModel =
      (placed.decomposer || []).length > 0 &&
      (placed.producer || []).length > 0 &&
      (placed.consumer1 || []).length > 0 &&
      (placed.consumer2 || []).length > 0 &&
      (placed.consumer3 || []).length > 0;

    if (!hasFullModel) {
      setSimulationLog(
        "❌ Для симуляции сначала собери полную пирамиду: продуценты, консументы I, II, III и редуценты."
      );
      return;
    }

    setPopulations((prev) => {
      const next = { ...prev };
      let log = "✅ Симуляция запущена. ";

      if (removedHare) {
        next.consumer1 = Math.max(10, prev.consumer1 - 20);
        next.consumer2 = Math.max(10, prev.consumer2 - 15);
        next.producers = Math.min(200, prev.producers + 20);
        log +=
          "После удаления зайца часть хищников теряет кормовую базу, поэтому численность консументов I и II снижается, а продуцентов становится больше. ";
      } else {
        next.producers = Math.max(30, prev.producers - 10);
        next.consumer1 = Math.min(140, prev.consumer1 + 10);
        next.consumer2 = Math.min(120, prev.consumer2 + 5);
        log +=
          "Экосистема работает устойчиво: травоядные используют ресурсы продуцентов, а хищники контролируют их численность. ";
      }

      if ((placed.decomposer || []).length > 1) {
        next.decomposers = Math.min(140, prev.decomposers + 10);
        log += "Активные редуценты ускоряют круговорот веществ. ";
      }

      if ((placed.consumer3 || []).length > 1) {
        next.consumer2 = Math.max(5, next.consumer2 - 5);
        log +=
          "Несколько высших хищников сильнее сдерживают консументов II порядка. ";
      }

      setSimulationLog(log);
      return next;
    });
  };

  const resetModel = () => {
    setPlaced({});
    setMsg("Перетащи организм");
    setHighlight({});
    setTaskResult("");
    setRemovedHare(false);
    setProducerEnergy("10000");
    setEnergyInputs({ consumer1: "", consumer2: "", consumer3: "" });
    setEnergyResult("");
    setChain([]);
    setChainResult("");
    setSelectedInfo(null);
    setPopulations({
      producers: 100,
      consumer1: 80,
      consumer2: 50,
      consumer3: 25,
      decomposers: 60,
    });
    setSimulationLog("Симуляция ещё не запускалась.");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-2 text-3xl font-bold">Экопирамида</h1>
        <p className="mb-6 text-gray-600">
          Перетаскивай организмы в правильные уровни, выполняй задания,
          проверяй поток энергии и собирай цепи питания.
        </p>

        <div className="mb-6 rounded-xl border bg-white p-4 shadow-sm">
          <div className="mb-3 flex flex-wrap gap-2">
            {tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => {
                  setActiveTaskId(task.id);
                  setTaskResult("");
                }}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  activeTaskId === task.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {task.title}
              </button>
            ))}
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <h2 className="text-lg font-semibold">{activeTask.title}</h2>
            <p className="mt-1 text-sm text-gray-600">{activeTask.topic}</p>
            <p className="mt-3 text-sm leading-6">{activeTask.instruction}</p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={checkTask}
                className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
              >
                Проверить задание
              </button>

              {activeTaskId === 2 && (
                <button
                  onClick={removeHare}
                  className="rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
                >
                  Удалить зайца
                </button>
              )}

              <button
                onClick={resetModel}
                className="rounded-lg bg-gray-700 px-4 py-2 text-white hover:bg-gray-800"
              >
                Сбросить модель
              </button>
            </div>

            {taskResult && (
              <div className="mt-4 rounded-lg border bg-white p-3 text-sm leading-6">
                {taskResult}
              </div>
            )}
          </div>
        </div>

        <div className="mb-6 rounded-xl border bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-xl font-semibold">
            Аналитический модуль — Энергия
          </h2>
          <p className="mb-4 text-sm text-gray-600">
            Введи энергию продуцентов и рассчитай значения по правилу 10%.
          </p>

          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Продуценты (кДж)
              </label>
              <input
                type="number"
                value={producerEnergy}
                onChange={(e) => setProducerEnergy(e.target.value)}
                className="w-full rounded-lg border px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Консументы I
              </label>
              <input
                type="number"
                value={energyInputs.consumer1}
                onChange={(e) =>
                  setEnergyInputs((prev) => ({
                    ...prev,
                    consumer1: e.target.value,
                  }))
                }
                className="w-full rounded-lg border px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Консументы II
              </label>
              <input
                type="number"
                value={energyInputs.consumer2}
                onChange={(e) =>
                  setEnergyInputs((prev) => ({
                    ...prev,
                    consumer2: e.target.value,
                  }))
                }
                className="w-full rounded-lg border px-3 py-2"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Консументы III
              </label>
              <input
                type="number"
                value={energyInputs.consumer3}
                onChange={(e) =>
                  setEnergyInputs((prev) => ({
                    ...prev,
                    consumer3: e.target.value,
                  }))
                }
                className="w-full rounded-lg border px-3 py-2"
              />
            </div>
          </div>

          <div className="mt-4">
            <button
              onClick={checkEnergy}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Проверить энергию
            </button>
          </div>

          {energyResult && (
            <div className="mt-4 rounded-lg border bg-slate-50 p-3 text-sm leading-6">
              {energyResult}
            </div>
          )}
        </div>

        <div className="mb-6 rounded-xl border bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-xl font-semibold">Цепи питания</h2>
          <p className="mb-4 text-sm text-gray-600">
            Нажимай на организмы ниже, чтобы собрать цепь питания по порядку.
            Например: продуцент → консумент I → консумент II.
          </p>

          <div className="flex flex-wrap gap-2">
            {data
              .filter((item) => item.tag !== "decomposer")
              .map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    addToChain(item.id);
                    setSelectedInfo(item);
                  }}
                  className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-100"
                >
                  {item.name}
                </button>
              ))}
          </div>

          <div className="mt-4 rounded-lg border bg-slate-50 p-3 text-sm leading-6">
            {chain.length
              ? chain.map((item) => item.name).join(" → ")
              : "Цепь пока не собрана."}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={checkChain}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
            >
              Проверить цепь
            </button>
            <button
              onClick={clearChain}
              className="rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-800"
            >
              Очистить цепь
            </button>
          </div>

          {chainResult && (
            <div className="mt-4 rounded-lg border bg-white p-3 text-sm leading-6">
              {chainResult}
            </div>
          )}
        </div>

        <div className="mb-6 rounded-xl border bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-xl font-semibold">Симуляция экосистемы</h2>
          <p className="mb-4 text-sm text-gray-600">
            Запусти модель и посмотри, как меняется состояние экосистемы.
          </p>

          <div className="grid gap-4 md:grid-cols-5">
            <div className="rounded-lg border bg-slate-50 p-3 text-sm">
              <div className="font-medium">Продуценты</div>
              <div className="mt-1 text-2xl font-bold">
                {populations.producers}
              </div>
            </div>
            <div className="rounded-lg border bg-slate-50 p-3 text-sm">
              <div className="font-medium">Консументы I</div>
              <div className="mt-1 text-2xl font-bold">
                {populations.consumer1}
              </div>
            </div>
            <div className="rounded-lg border bg-slate-50 p-3 text-sm">
              <div className="font-medium">Консументы II</div>
              <div className="mt-1 text-2xl font-bold">
                {populations.consumer2}
              </div>
            </div>
            <div className="rounded-lg border bg-slate-50 p-3 text-sm">
              <div className="font-medium">Консументы III</div>
              <div className="mt-1 text-2xl font-bold">
                {populations.consumer3}
              </div>
            </div>
            <div className="rounded-lg border bg-slate-50 p-3 text-sm">
              <div className="font-medium">Редуценты</div>
              <div className="mt-1 text-2xl font-bold">
                {populations.decomposers}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <button
              onClick={runSimulation}
              className="rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
            >
              Запустить симуляцию
            </button>
          </div>

          <div className="mt-4 rounded-lg border bg-slate-50 p-4 text-sm leading-6">
            {simulationLog}
          </div>
        </div>

        <div className="mb-6 rounded-xl border bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-xl font-semibold">Подсказка об организме</h2>
          <p className="mb-4 text-sm text-gray-600">
            Нажми на карточку в банке или на кнопку в цепи питания, чтобы
            увидеть краткое описание организма и его роль в экосистеме.
          </p>

          <div className="min-h-[88px] rounded-lg border bg-slate-50 p-4 text-sm leading-6">
            {selectedInfo ? (
              <>
                <div className="text-base font-semibold">
                  {selectedInfo.name}
                </div>
                <div className="mt-2">{selectedInfo.description}</div>
              </>
            ) : (
              "Выбери организм, чтобы посмотреть всплывающую подсказку."
            )}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-xl font-semibold">Банк</h2>
            {data.map((o) => (
              <div
                key={o.id}
                draggable
                onDragStart={() => setDrag(o.id)}
                onClick={() => setSelectedInfo(o)}
                className="mb-2 cursor-grab rounded-lg border bg-white p-3 shadow-sm"
              >
                {o.name}
              </div>
            ))}
          </div>

          <div className="md:col-span-2 rounded-xl border bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-xl font-semibold">Пирамида</h2>

            {levels.map((l) => (
              <div
                key={l.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => drop(l.id)}
                className={`mb-3 min-h-[86px] rounded-lg border-2 border-dashed p-4 transition ${getColor(
                  l.id
                )}`}
              >
                <b>{l.label}</b>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(placed[l.id] || []).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 rounded-lg border bg-slate-50 px-3 py-2"
                    >
                      <span>{item.name}</span>
                      <button
                        onClick={() => removeOrganism(l.id, item.id)}
                        className="rounded bg-red-100 px-2 py-1 text-xs text-red-700 hover:bg-red-200"
                      >
                        убрать
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border bg-white p-4 text-lg shadow-sm">
          {msg}
        </div>
      </div>
    </div>
  );
}