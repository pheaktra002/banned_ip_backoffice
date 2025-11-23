import { lazy } from 'react';

import { RoleBasedGuard } from 'src/auth/guard';

import { paths } from '../paths';
import AuthPage from '../../components/customize/auth-page';

// ----------------------------------------------------------------------

// INVOICE
const InvoiceListPage = lazy(() => import('src/pages/cashier/invoice/list'));
const EditInvoicePage = lazy(() => import('src/pages/cashier/invoice/edit'));
// PRE INVOICE
const PreInvoiceNewPage = lazy(() => import('src/pages/cashier/pre-invoice/new'));
const PreInvoiceListPage = lazy(() => import('src/pages/cashier/pre-invoice/list'));

// ----------------------------------------------------------------------

export const cashierRoutes = [
    {
        path: 'cashier',
        element: <AuthPage />,
        children: [
            {
                element: (
                    <RoleBasedGuard
                        hasContent
                        roles={[...paths.cashier.preInvoice.permission]}
                        children={
                            <PreInvoiceListPage />
                        }
                    />
                ),
                index: true
            },
            {
                path: 'pre-invoice',
                children: [
                    {
                        element: (
                            <RoleBasedGuard
                                hasContent
                                roles={[...paths.cashier.preInvoice.permission]}
                                children={
                                    <PreInvoiceListPage />
                                }
                            />
                        ),
                        index: true
                    },
                    {
                        path: ':id',
                        element: (
                            <RoleBasedGuard
                                hasContent
                                roles={[...paths.cashier.preInvoice.permission]}
                                children={
                                    <PreInvoiceNewPage />
                                }
                            />
                        )
                    },
                ],
            },
            {
                path: 'invoice',
                children: [
                    {
                        element: (
                            <RoleBasedGuard
                                hasContent
                                roles={[...paths.cashier.invoice.permission]}
                                children={
                                    <InvoiceListPage />
                                }
                            />
                        ),
                        index: true
                    },
                    {
                        path: ':id/edit',
                        element: (
                            <RoleBasedGuard
                                hasContent
                                roles={[...paths.cashier.invoice.permission]}
                                children={
                                    <EditInvoicePage />
                                }
                            />
                        )
                    },
                ],
            },
        ],
    },
];
