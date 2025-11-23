import { Helmet } from 'react-helmet-async';

import { TAB_NAME } from 'src/config-global';

import LaboratoryItemIndex from 'src/sections/laboratory/laboratory-item/laboratory-item-index';

// ----------------------------------------------------------------------

export default function Page() {
	return (
		<>
			<Helmet>
				<title> {TAB_NAME}: Laboratory Item</title>
			</Helmet>

			<LaboratoryItemIndex />
		</>
	);
}
