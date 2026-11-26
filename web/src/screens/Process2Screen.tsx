import { ProcessTimelines2 } from "components/ProcessTimeline2";
import type { FC } from "react";

export type IProcess2ScreenProps = Record<string, never>;

export const Process2Screen: FC<IProcess2ScreenProps> = (_props) => {
  return (
    <div>
      <h3 className="p-3">Process Timeline Visualization</h3>
      <ProcessTimelines2 />
    </div>
  );
};
