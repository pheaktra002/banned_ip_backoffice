import { Gazetter } from "./gazetter";
import { GazetterData } from "./gazetter-data";

export type GazetteerAction =
  | { type: 'REQUEST' }
  | {
    type: 'RESPONSE';
    gazetterType: 'ខេត្ត' | 'ស្រុក' | 'ឃុំ' | 'ភូមិ';
    data: Gazetter[];
    parrentGazetteer: Gazetter;
    message?: string;
  }
  | {
    type: 'VILLAGE';
    data: string; // village code
    message?: string;
  }
  | { type: 'ERROR'; data: []; message?: string }
  | {
    type: 'INIT';
    data: GazetterData;
    message?: string;
  };
