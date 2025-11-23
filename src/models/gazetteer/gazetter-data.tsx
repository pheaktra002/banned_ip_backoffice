import { Gazetter } from "./gazetter";

export type GazetterData = {
  proCity: Gazetter[];
  district: Gazetter[];
  commune: Gazetter[];
  village: Gazetter[];
  selecteProCity: Gazetter;
  selectedistrict: Gazetter;
  selecteCommune: Gazetter;
  selecteVillage: Gazetter;
};
