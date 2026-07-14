import ruPart1Base from "./ru.part1.base";
import ruPart1 from "./ru.part1";
import ruPart2 from "./ru.part2";
import ruPart3 from "./ru.part3";
import ruPart4 from "./ru.part4";
import ruPart5 from "./ru.part5";
import ruPart6 from "./ru.part6";
import ruPart7 from "./ru.part7";
import ruRuntimeNotice from "./ru.runtimeNotice";
import ruApproval from "./ru.approval";
import ruEngineTaskOutput from "./ru.engineTaskOutput";
import ruModes from "./ru.modes";
import ruModels from "./ru.models";

const ruPart2Settings =
  (ruPart2 as { settings?: Partial<typeof ruPart1.settings> }).settings ?? {};
const ruPart3Settings =
  (ruPart3 as { settings?: Partial<typeof ruPart1.settings> }).settings ?? {};
const ruPart1Composer =
  (ruPart1 as { composer?: Partial<typeof ruPart6.composer> }).composer ?? {};
const ruPart2Composer =
  (ruPart2 as { composer?: Partial<typeof ruPart6.composer> }).composer ?? {};
const ruPart3Composer =
  (ruPart3 as { composer?: Partial<typeof ruPart6.composer> }).composer ?? {};
const ruPart6Composer =
  (ruPart6 as { composer?: Partial<typeof ruPart6.composer> }).composer ?? {};
const ruPart7Messages =
  (ruPart7 as { messages?: Partial<typeof ruPart1.messages> }).messages ?? {};

const ru = {
  ...ruPart1Base,
  ...ruPart1,
  ...ruPart2,
  ...ruRuntimeNotice,
  ...ruApproval,
  ...ruEngineTaskOutput,
  ...ruPart3,
  ...ruPart4,
  ...ruPart5,
  ...ruPart6,
  ...ruModes,
  ...ruModels,
  messages: {
    ...ruPart1.messages,
    ...ruPart7Messages,
  },
  composer: {
    ...ruPart1Composer,
    ...ruPart2Composer,
    ...ruPart3Composer,
    ...ruPart6Composer,
  },
  settings: {
    ...ruPart1.settings,
    ...ruPart2Settings,
    ...ruPart3Settings,
  },
};

export default ru;
