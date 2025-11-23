import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import ExcelIndex from 'src/sections/excel/excel-index';

// ----------------------------------------------------------------------

export default function Page() {
	return (
		<>
			<Helmet>
				<title> {TAB_NAME}: Excel</title>
			</Helmet>

			<ExcelIndex />
		</>
	);
}
