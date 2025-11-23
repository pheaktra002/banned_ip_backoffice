import * as Yup from 'yup';

export const CategoryPriceListSchema = Yup.object().shape({
    categoryName: Yup.string().required('Category Name is required').max(100),
    description: Yup.string().nullable(),
    membershipPrices: Yup.array().of(
        Yup.object().optional().shape({
            membershipId: Yup.string().required('Membership is required'),
            membershipName: Yup.string().required('Membership name is required'),
            discount: Yup.number()
                .typeError('Discount must be a number')
                .required('Discount is required')
                .max(100, 'Discount must be less than 100')
                .positive('Discount must be positive'),

        })
    ).min(1, 'At least one membership price is required'),
}); 