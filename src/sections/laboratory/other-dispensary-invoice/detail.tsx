import { paths } from 'src/routes/paths';

import { LoadingScreen } from 'src/components/loading-screen';

import { isPharmacy } from 'src/types/item-type';

import DetailHeader from './detail-header';
import DetailBody from './components/detail-body';
import { useOtherDispensaryInvoice, OtherDispensaryInvoiceProvider } from './provider';

const OtherDispensaryInvoiceDetailContent = () => {
  const { invoiceHeader, isLoading } = useOtherDispensaryInvoice();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <DetailHeader
        backLink={
          isPharmacy(invoiceHeader?.medicineType ?? '')
            ? paths.pharmacy.otherDispensaryInvoice.root
            : paths.laboratory.otherDistributeInvoice.root
        }
        title={`Other Dispensary Invoice Number: ${invoiceHeader?.invoiceNumber}`}
      />
      <DetailBody />
    </>
  );
};

const OtherDispensaryInvoiceDetail = () => (
  <OtherDispensaryInvoiceProvider>
    <OtherDispensaryInvoiceDetailContent />
  </OtherDispensaryInvoiceProvider>
);

export default OtherDispensaryInvoiceDetail;
