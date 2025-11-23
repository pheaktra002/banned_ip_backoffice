import * as Yup from 'yup';

export const ItemPriceListSchema = Yup.object().shape({
    itemName: Yup.string().required('Item Name is required').max(100),
    itemCategory: Yup.string().required('Item Category is required').max(100),
    fullPrice: Yup.number()
        .typeError('Full Price must be a number')
        .required('Full Price is required')
        .positive('Full Price must be positive'),
    description: Yup.string().nullable(),
    membershipPrices: Yup.array().of(
        Yup.object().shape({
            membershipId: Yup.string(),
            membershipName: Yup.string(),
            price: Yup.number().nullable()
                .typeError('Price must be a number')
                .positive('Price must be positive'),
        })
    ),
}); 