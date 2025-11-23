import { useMemo } from 'react';

import { paths } from 'src/routes/paths';

import { ROLES } from 'src/_mock/_role';
import { useTranslate } from 'src/locales';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name: string) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
);

const ICONS = {
  admin: icon('admin'),
  patient: icon('patient'),
  dashboard: icon('dashboard'),
  cashier: icon('ic_invoice'),
  diagnosis: icon('diagnosis'),
  doctor: icon('doctor'),
  idp: icon('idp'),
  lock: icon('lock'),
  medicine: icon('medicine'),
  menu: icon('menu'),
  report: icon('report'),
  service: icon('service'),
  user: icon('user'),
  visit: icon('visit'),
  hospital: icon('hospital'),
  composition: icon('medicine'),
  classification: icon('menu'),
  laboratory: icon('laboratory'),
  supplier: icon('supplier'),
  pharmacy: icon('pharmacy'),
  campus: icon('campus'),
  clinic: icon('clinic'),
  chat: icon('chat'),
  visitor: icon('visitor'),
  preInvoice: icon('ic_pre_invoice'),
  invoice: icon('ic_invoice'),
  masterList: icon('master_list'),
  notification: icon('notification'),
  data: icon('data'),
  clock: icon('clock'),
};

// ----------------------------------------------------------------------

export function useNavData() {
  const { t } = useTranslate();

  const data = useMemo(
    () => [
      {
        subheader: t('patients'),
        items: [
          {
            title: t('patient registration'),
            path: paths.management.management.patient,
            icon: ICONS.patient,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.receptionist, ROLES.nurse],
          },
          {
            title: t('patient visit'),
            path: paths.management.management.visit,
            icon: ICONS.visitor,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.receptionist, ROLES.nurse, ROLES.doctor],
          },
          {
            title: t('full treatments'),
            path: paths.management.treatment,
            icon: ICONS.diagnosis,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.doctor, ROLES.nurse],
          },
          {
            title: t('brief treatments'),
            path: paths.management.briefTreatment.root,
            icon: ICONS.masterList,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.doctor, ROLES.nurse],
          },
          {
            title: t('patient reminder'),
            path: paths.management.patientReminder.root,
            icon: ICONS.clock,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.doctor, ROLES.nurse],
          },
          {
            title: t('dashboard'),
            path: paths.management.dashboard.root,
            icon: ICONS.dashboard,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.receptionist, ROLES.nurse],
            children: [
              {
                title: t('patient visit'),
                path: paths.management.dashboard.patientVisit,
                roles: [ROLES.super_admin, ROLES.admin_user, ROLES.receptionist, ROLES.nurse],
              },
              {
                title: t('patient vital sign'),
                path: paths.management.dashboard.patientVitalSign,
                roles: [ROLES.super_admin, ROLES.admin_user, ROLES.receptionist, ROLES.nurse],
              },
              {
                title: t('patient payment'),
                path: paths.management.dashboard.patientPayment,
                roles: [ROLES.super_admin, ROLES.admin_user, ROLES.receptionist, ROLES.nurse],
              },
            ],
          },
          {
            title: t('pharmacy list'),
            path: paths.pharmacy.root,
            icon: ICONS.pharmacy,
            roles: [ROLES.super_admin, ROLES.pharmacist, ROLES.admin_user, ROLES.nurse],
            children: [
              {
                title: t('list stock'),
                path: paths.pharmacy.listStock.root,
                roles: [ROLES.super_admin, ROLES.pharmacist, ROLES.admin_user, ROLES.nurse],
              },
              {
                title: t('drug list'),
                path: paths.pharmacy.medicine.root,
                roles: [ROLES.super_admin, ROLES.pharmacist, ROLES.admin_user, ROLES.nurse],
              },
              {
                title: t('transfer stock'),
                path: paths.pharmacy.transferStock.root,
                roles: [ROLES.super_admin, ROLES.pharmacist, ROLES.admin_user, ROLES.nurse],
              },
              {
                title: t('patient dispensary'),
                path: paths.pharmacy.prescription.root,
                roles: [ROLES.super_admin, ROLES.pharmacist, ROLES.admin_user, ROLES.nurse],
              },
              {
                title: t('other dispensary'),
                path: paths.pharmacy.otherDispensaryInvoice.root,
                roles: [ROLES.super_admin, ROLES.pharmacist, ROLES.admin_user, ROLES.nurse],
              },
              {
                title: t('stock adjustment'),
                path: paths.pharmacy.stockAdjustment.root,
                roles: [ROLES.super_admin, ROLES.pharmacist, ROLES.admin_user],
              },
            ],
          },
          {
            title: t('laboratory list'),
            path: paths.laboratory.root,
            icon: ICONS.laboratory,
            roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
            children: [
              {
                title: t('invoice list'),
                path: paths.laboratory.listStock.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('item list'),
                path: paths.laboratory.item.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('laboratory test'),
                path: paths.laboratory.test.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('laboratory request'),
                path: paths.laboratory.requestTest.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('test validation'),
                path: paths.laboratory.testValidation.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('machine test'),
                path: paths.laboratory.machineTest.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('machine test mapper'),
                path: paths.laboratory.machineMapper.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('other distribute'),
                path: paths.laboratory.otherDistributeInvoice.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
              {
                title: t('stock adjustment'),
                path: paths.laboratory.stockAdjustment.root,
                roles: [ROLES.super_admin, ROLES.lab_tech, ROLES.admin_user],
              },
            ],
          },
        ],
      },

      // Cashier
      {
        subheader: t('Cashiers'),
        items: [
          {
            title: t('pre-invoices'),
            path: paths.cashier.root,
            icon: ICONS.preInvoice,
            roles: [ROLES.super_admin, ROLES.cashier, ROLES.receptionist, ROLES.admin_user],
          },
          {
            title: t('invoices'),
            path: paths.cashier.invoice.root,
            icon: ICONS.invoice,
            roles: [ROLES.super_admin, ROLES.cashier, ROLES.receptionist, ROLES.admin_user],
          },
        ],
      },

      {
        subheader: t('reports'),
        items: [
          {
            title: t('stock card'),
            path: paths.report.stockCard,
            icon: ICONS.report,
            roles: [
              ROLES.super_admin,
              ROLES.admin_user,
              ROLES.pharmacist,
              ROLES.lab_tech,
              ROLES.nurse,
              ROLES.receptionist,
            ],
          },
          {
            title: t('excel'),
            path: paths.report.excel,
            icon: ICONS.data,
            roles: [
              ROLES.super_admin,
              ROLES.admin_user,
              ROLES.pharmacist,
              ROLES.lab_tech,
              ROLES.nurse,
              ROLES.receptionist,
            ],
          },
        ],
      },
      {
        subheader: t('setup'),
        items: [
          {
            title: t('master lists'),
            path: paths.setup.masterList.root,
            icon: ICONS.masterList,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.doctor, ROLES.pharmacist, ROLES.lab_tech],
            children: [
              {
                title: t('supplier'),
                path: paths.setup.masterList.supplier.root,
                roles: paths.setup.masterList.supplier.permission,
              },
              {
                title: t('generic'),
                path: paths.setup.masterList.generic.root,
                roles: paths.setup.masterList.generic.permission,
              },
              {
                title: t('diagnosis'),
                path: paths.setup.masterList.diagnosis.root,
                roles: paths.setup.masterList.diagnosis.permission,
              },
              {
                title: t('composition'),
                path: paths.setup.masterList.composition.root,
                roles: paths.setup.masterList.composition.permission,
              },
              {
                title: t('classification'),
                path: paths.setup.masterList.classification.root,
                roles: paths.setup.masterList.classification.permission,
              },
            ],
          },
          {
            title: t('price list'),
            path: paths.setup.membership.root,
            icon: ICONS.user,
            roles: [ROLES.super_admin, ROLES.admin_user, ROLES.accounting],
            children: [
              {
                title: t('membership type'),
                path: paths.setup.membership.type.root,
                roles: paths.setup.membership.type.permission,
              },
              {
                title: t('item price list'),
                path: paths.setup.membership.itemPriceList.root,
                roles: paths.setup.membership.itemPriceList.permission,
              },
              {
                title: t('category price list'),
                path: paths.setup.membership.categoryPriceList.root,
                roles: paths.setup.membership.categoryPriceList.permission,
              },
            ],
          },
          {
            title: t('campus'),
            path: paths.setup.campus.root,
            icon: ICONS.campus,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
          {
            title: t('clinic'),
            path: paths.setup.clinic.root,
            icon: ICONS.clinic,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
          {
            title: t('division'),
            path: paths.setup.division.root,
            icon: ICONS.visit,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
          {
            title: t('doctor'),
            path: paths.setup.doctor.root,
            icon: ICONS.doctor,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
          {
            title: t('hospital'),
            path: paths.setup.hospital.root,
            icon: ICONS.hospital,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
          {
            title: t('service'),
            path: paths.setup.service.root,
            icon: ICONS.service,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
          {
            title: t('main value list'),
            path: paths.setup.mainValueList.root,
            icon: ICONS.hospital,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
        ],
      },
      {
        subheader: t('administration'),
        items: [
          {
            title: t('user'),
            path: paths.setup.user.root,
            icon: ICONS.user,
            roles: [ROLES.super_admin, ROLES.admin_user],
          },
          {
            title: t('chat'),
            path: paths.setup.chat.root,
            icon: ICONS.chat,
            roles: [ROLES.super_admin],
          },
          {
            title: t('request map'),
            path: paths.setup.requestMap.root,
            icon: ICONS.admin,
            roles: [ROLES.super_admin],
          },
          // {
          //   title: t('notification'),
          //   path: paths.setup.notification.root,
          //   icon: ICONS.notification,
          //   roles: [ROLES.admin_user],
          // },
        ],
      },
    ],
    [t]
  );

  // Filter out subheaders and items based on user roles
  const filterNavigationByRole = (userRoles: string[]): typeof data =>
    data
      .map((section) => {
        // Filter items based on roles, including nested children
        const filteredItems = section.items
          .map((item) => {
            // Check if the item has children
            if (item.children) {
              // Filter children based on roles
              const filteredChildren = item.children.filter(
                (child) => !child.roles || child.roles.some((role) => userRoles.includes(role))
              );

              // If no children are accessible, filter out the parent item
              if (filteredChildren.length === 0) return null;

              // Return item with filtered children
              return {
                ...item,
                children: filteredChildren,
              };
            }

            // For items without children, check their own roles
            return !item.roles || item.roles.some((role) => userRoles.includes(role)) ? item : null;
          })
          .filter((item): item is NonNullable<typeof item> => item !== null);

        // If no items are accessible, return null to filter out the section
        if (filteredItems.length === 0) return null;

        // Return section with filtered items
        return {
          ...section,
          items: filteredItems,
        };
      })
      .filter((section): section is NonNullable<typeof section> => section !== null);

  return {
    data,
    filterNavigationByRole,
  };
}
