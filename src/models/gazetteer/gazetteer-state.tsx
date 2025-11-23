import { GazetterData } from "./gazetter-data";

export type GazetteerState = {
  loading: boolean;
  error: string | null;
  message: string | null | undefined;
  data: GazetterData;
};
