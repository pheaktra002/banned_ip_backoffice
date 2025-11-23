
import {TableNoData} from "../table";

// ----------------------------------------------------------------------

type Props = {
  loading?: boolean;
};

export function EmptyOrLoading({ loading }: Props) {
  return loading?(<TableNoData notFound/>):(<TableNoData notFound/>)
}
