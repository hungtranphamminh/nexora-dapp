import IconAIChat from "./ai-chat";
import IconCreate from "./create";
import IconCreateAgent from "./create-agent";
import IconEarn from "./earn";
import IconMyAgents from "./my-agents";
import IconMyDapps from "./my-dapps";
import IconStake from "./stake";
import IconStore from "./store";

export const IconItem = ({
  index,
  isActive,
}: {
  index: number;
  isActive: boolean;
}) => {
  const ICONS = {
    0: <IconStore isActive={isActive} />,
    1: <IconMyAgents isActive={isActive} />,
    2: <IconMyDapps isActive={isActive} />,
    3: <IconCreate isActive={isActive} />,
    4: <IconCreateAgent isActive={isActive} />,
    5: <IconAIChat isActive={isActive} />,
    6: <IconStake isActive={isActive} />,
    7: <IconEarn isActive={isActive} />,
  };

  return <>{ICONS[index as keyof typeof ICONS]}</>;
};
