import { AppContext, type IAppContext } from "app/AppContext";
import { JsonView } from "components/JsonView";
import { type FC, useContext, useEffect, useState } from "react";
import { api } from "services/HaskellApiService";

export type IDebugScreenProps = Record<string, never>;

export const DebugScreen: FC<IDebugScreenProps> = (_props) => {
  const { selectedSid } = useContext(AppContext) as IAppContext;

  const [debugInfo, setDebugInfo] = useState<object | null>(null);
  useEffect(() => {
    api
      .getDebugInfo(selectedSid)
      .then((response) => setDebugInfo(response.data))
      .catch((err: unknown) => console.error(err));
  }, [selectedSid]);

  const [synthesisNodeData, setSynthesisNodeData] = useState<object | null>(
    null,
  );
  useEffect(() => {
    api
      .getNode(selectedSid)
      .then((response) => setSynthesisNodeData(response.data))
      .catch((err: unknown) => console.error(err));
  }, [selectedSid]);

  return (
    <div className="m-3">
      {selectedSid ? (
        synthesisNodeData ? (
          <div className="d-flex flex-column">
            <h3>Current node</h3>
            <JsonView value={synthesisNodeData} />
            <h3>Debug info</h3>
            <JsonView value={debugInfo ?? {}} />
          </div>
        ) : (
          <pre> Updating... </pre>
        )
      ) : (
        <pre> Synthesis is not selected! </pre>
      )}
    </div>
  );
};
